import type { ReleasePreview } from './preview';
import type { Invoice } from './types';

const mode = 'INTERNAL_TEST_ONLY';
const storeName = 'recipient-inbox';

type DeliveryKey = Pick<Invoice, 'organization_id' | 'customer_id' | 'id'>;

export interface InvoiceDelivery {
  key: [string, string, string];
  invoiceNumber: string;
  recipient: string;
  subject: string;
  body: string;
  sentAt: string;
  outcome: 'delivered_to_internal_sink';
  mode: typeof mode;
}

function key(invoice: DeliveryKey): InvoiceDelivery['key'] {
  return [invoice.organization_id, invoice.customer_id, invoice.id];
}

export class InvoiceRehearsalInbox {
  constructor(private readonly db: IDBDatabase) {}

  close() {
    this.db.close();
  }

  async track(invoice: DeliveryKey) {
    const lookup = this.db
      .transaction(storeName)
      .objectStore(storeName)
      .get(key(invoice));
    return new Promise<InvoiceDelivery | undefined>((resolve, reject) => {
      lookup.onsuccess = () => resolve(lookup.result);
      lookup.onerror = () => reject(lookup.error);
    });
  }

  /** The message and its outcome commit in the same recipient-inbox transaction.
   * A retried or concurrent command returns the original delivery.
   */
  async send(release: ReleasePreview, invoiceId: string) {
    const invoice = release
      .read('staff')
      .release_invoices.find((row) => row.id === invoiceId);
    const recipient = invoice?.snapshot.customer.email;
    if (
      !invoice ||
      invoice.organization_id !== release.organizationId ||
      invoice.customer_id !== invoice.snapshot.customer.id ||
      invoice.snapshot.internal_test !== true ||
      !recipient ||
      !/^[^\s@]+@example\.test$/.test(recipient)
    ) {
      throw new Error(
        'An exact synthetic invoice and test recipient are required.',
      );
    }

    const subject = `Invoice ${invoice.invoice_number}`;
    const money = new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: invoice.currency,
    });
    const message: InvoiceDelivery = {
      key: key(invoice),
      invoiceNumber: invoice.invoice_number,
      recipient,
      subject,
      body: [
        invoice.snapshot.company.name,
        subject,
        ...invoice.snapshot.lines.map(
          (line) =>
            `${line.description}: ${money.format(line.amount_minor / 100)}`,
        ),
        `Total: ${money.format(invoice.total_minor / 100)}`,
      ].join('\n'),
      sentAt: new Date().toISOString(),
      outcome: 'delivered_to_internal_sink',
      mode,
    };
    const tx = this.db.transaction(storeName, 'readwrite');
    const store = tx.objectStore(storeName);
    const lookup = store.get(message.key);
    return new Promise<InvoiceDelivery>((resolve, reject) => {
      let delivered = message;
      lookup.onsuccess = () => {
        if (lookup.result) delivered = lookup.result;
        else store.add(message);
      };
      tx.oncomplete = () => resolve(delivered);
      tx.onabort = () =>
        reject(tx.error ?? new Error('Delivery was not saved.'));
    });
  }
}

export async function openInvoiceRehearsalInbox() {
  return new Promise<InvoiceRehearsalInbox>((resolve, reject) => {
    const open = indexedDB.open('propel-invoice-rehearsal', 1);
    open.onupgradeneeded = () => {
      open.result.createObjectStore(storeName, { keyPath: 'key' });
    };
    open.onsuccess = () => resolve(new InvoiceRehearsalInbox(open.result));
    open.onerror = () => reject(open.error);
    open.onblocked = () => reject(new Error('The inbox is busy.'));
  });
}
