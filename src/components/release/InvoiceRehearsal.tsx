import { useEffect, useState } from 'react';
import { sampleCompanies } from '../../domain/platform';
import {
  openInvoiceRehearsalInbox,
  type InvoiceDelivery,
} from '../../domain/release/invoice-rehearsal';
import { ReleasePreview } from '../../domain/release/preview';
import type { Invoice } from '../../domain/release/types';
import { releasePreviewVersion } from '../../lib/release';

type InvoiceKey = Pick<Invoice, 'organization_id' | 'customer_id' | 'id'>;
const sessionKey = 'propel-invoice-rehearsal-current';

async function createTestInvoice(release: ReleasePreview) {
  await release.command('staff', 'publish_offer', {
    version_id: release.version.id,
  });
  const [offer] = release.read('staff').release_offers;
  await release.command('customer', 'decide_offer', {
    offer_id: offer.id,
    decision: 'accepted',
    note: 'Internal rehearsal',
    consent: true,
  });
  await release.command('staff', 'create_contract', {
    offer_id: offer.id,
    terms: 'Synthetic internal contract for invoice delivery rehearsal.',
    legal_reference: 'Invoice rehearsal only',
  });
  const [contract] = release.read('staff').release_contracts;
  await release.command('customer', 'sign_contract', {
    contract_id: contract.id,
    typed_name: 'Synthetic Customer',
    document_hash: contract.document_hash,
    consent: true,
  });
  await release.command('staff', 'create_invoice', {
    contract_id: contract.id,
  });
  return release.read('staff').release_invoices[0];
}

function readInvoiceKey(): InvoiceKey | null {
  try {
    const key = JSON.parse(sessionStorage.getItem(sessionKey) ?? 'null');
    return key &&
      [key.id, key.organization_id, key.customer_id].every(
        (part) => typeof part === 'string',
      )
      ? key
      : null;
  } catch {
    return null;
  }
}

async function track(invoice: InvoiceKey) {
  const inbox = await openInvoiceRehearsalInbox();
  try {
    return await inbox.track(invoice);
  } finally {
    inbox.close();
  }
}

export function InvoiceRehearsal() {
  const [{ organizationId, release }] = useState(() => {
    const company = sampleCompanies[0];
    return {
      organizationId: company.id,
      release: new ReleasePreview(company.id, releasePreviewVersion(company)),
    };
  });
  const [invoice, setInvoice] = useState<Invoice | null>(null);
  const [delivery, setDelivery] = useState<InvoiceDelivery>();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    const previous = readInvoiceKey();
    if (!previous || previous.organization_id !== organizationId) return;
    let active = true;
    void track(previous).then(
      (receipt) => {
        if (active) setDelivery(receipt);
      },
      () => {
        if (active) setError('Could not open the delivery record.');
      },
    );
    return () => {
      active = false;
    };
  }, [organizationId]);

  async function run(command: () => Promise<void>) {
    setBusy(true);
    setError('');
    try {
      await command();
    } catch {
      setError(
        'The command did not complete. Check the invoice delivery record.',
      );
    } finally {
      setBusy(false);
    }
  }

  const trackedDelivery =
    !invoice || invoice.id === delivery?.key[2] ? delivery : undefined;

  return (
    <main>
      <h1>Invoice delivery rehearsal</h1>
      <p>Internal test only. Delivery goes to the synthetic recipient inbox.</p>
      <button
        disabled={busy || !!invoice}
        onClick={() =>
          void run(async () => {
            setInvoice(await createTestInvoice(release));
            setDelivery(undefined);
          })
        }
      >
        Create test invoice
      </button>
      {invoice && (
        <>
          <h2>{invoice.invoice_number}</h2>
          <button
            disabled={busy || delivery?.key[2] === invoice.id}
            onClick={() =>
              void run(async () => {
                const inbox = await openInvoiceRehearsalInbox();
                try {
                  const key: InvoiceKey = {
                    id: invoice.id,
                    organization_id: invoice.organization_id,
                    customer_id: invoice.customer_id,
                  };
                  sessionStorage.setItem(sessionKey, JSON.stringify(key));
                  await inbox.send(release, invoice.id);
                  setDelivery(await inbox.track(key));
                } finally {
                  inbox.close();
                }
              })
            }
          >
            Send test invoice
          </button>
        </>
      )}
      <section aria-labelledby="delivery-title" aria-live="polite">
        <h2 id="delivery-title">Delivery status</h2>
        {trackedDelivery ? (
          <>
            <p>
              {trackedDelivery.invoiceNumber} delivered to the internal inbox
            </p>
            <dl>
              <dt>Recipient</dt>
              <dd>{trackedDelivery.recipient}</dd>
              <dt>Sent</dt>
              <dd>{trackedDelivery.sentAt}</dd>
            </dl>
            <pre>{trackedDelivery.body}</pre>
          </>
        ) : (
          <p>No delivery recorded.</p>
        )}
      </section>
      {error && <p role="alert">{error}</p>}
    </main>
  );
}
