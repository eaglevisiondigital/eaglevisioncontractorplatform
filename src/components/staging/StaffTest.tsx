import { useCallback, useEffect, useRef, useState } from 'react';
import { productBrand } from '../../domain/brand';
import './staff-test.css';

type EstimateLine = {
  description: string;
  quantity: number;
  unit_minor: number;
};
type Source = { estimate_id: string; version_id: string };
type RecordSummary = { id: string; number: string; total_minor: number };

export type StaffCommand =
  | { action: 'read' }
  | ({ action: 'estimate' } & EstimateLine)
  | ({ action: 'convert' } & Source)
  | { action: 'direct'; total_minor: number };

export type StaffView = {
  company: string;
  checkout_enabled: false;
  gate: 'disabled';
  estimate: (RecordSummary & EstimateLine & { version_id: string }) | null;
  converted: (RecordSummary & Source) | null;
  direct: (RecordSummary & { estimate_id: null; version_id: null }) | null;
};

type Write = Exclude<StaffCommand, { action: 'read' }>;
type Props = {
  execute: (command: StaffCommand) => Promise<StaffView>;
  onSignOut: () => void;
};

const usd = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD',
});
const money = (minor: number) => usd.format(minor / 100);
const inRange = (value: number) =>
  Number.isInteger(value) && value >= 1 && value <= 10000;

function cents(input: string) {
  if (!/^(?:\d{1,3}(?:\.\d{1,2})?|\.\d{1,2})$/.test(input)) return 0;
  const [whole, fraction = ''] = input.split('.');
  const value = Number(whole) * 100 + Number(fraction.padEnd(2, '0'));
  return inRange(value) ? value : 0;
}

function confirmed(view: StaffView, expected: Write | null) {
  const { estimate, converted, direct } = view;
  if (
    view.checkout_enabled !== false ||
    view.gate !== 'disabled' ||
    !view.company ||
    [estimate, converted, direct].some(
      (r) => r !== null && (!r.id || !r.number || !inRange(r.total_minor)),
    ) ||
    (estimate &&
      (!estimate.version_id ||
        !inRange(estimate.unit_minor) ||
        !Number.isInteger(estimate.quantity) ||
        estimate.quantity < 1 ||
        estimate.quantity > 100 ||
        estimate.total_minor !== estimate.quantity * estimate.unit_minor)) ||
    (converted &&
      (!estimate ||
        converted.estimate_id !== estimate.id ||
        converted.version_id !== estimate.version_id ||
        converted.total_minor !== estimate.total_minor)) ||
    (direct && (direct.estimate_id !== null || direct.version_id !== null))
  )
    return false;
  if (!expected) return true;
  switch (expected.action) {
    case 'estimate':
      return (
        estimate?.description === expected.description &&
        estimate.quantity === expected.quantity &&
        estimate.unit_minor === expected.unit_minor
      );
    case 'convert':
      return (
        converted?.estimate_id === expected.estimate_id &&
        converted.version_id === expected.version_id
      );
    case 'direct':
      return direct?.total_minor === expected.total_minor;
  }
}

function RecordDetails({
  row,
  source,
}: {
  row: RecordSummary;
  source: string;
}) {
  return (
    <>
      <strong className="st-number">{row.number}</strong>
      <p>{source}</p>
      <div className="st-total">
        Total <strong>{money(row.total_minor)}</strong>
      </div>
    </>
  );
}

function NewEstimate({ save }: { save: (command: Write) => void }) {
  const [work, setWork] = useState('');
  const [count, setCount] = useState('1');
  const [price, setPrice] = useState('');
  const description = work.trim();
  const quantity =
    /^[1-9]\d{0,2}$/.test(count) && Number(count) <= 100 ? Number(count) : 0;
  const unit_minor = cents(price);
  const total = quantity * unit_minor;
  const valid = /^[a-zA-Z0-9 ]{1,100}$/.test(description) && inRange(total);
  return (
    <form
      onSubmit={(event) => {
        event.preventDefault();
        if (valid)
          save({ action: 'estimate', description, quantity, unit_minor });
      }}
    >
      <label>
        Work description
        <input
          value={work}
          onChange={(e) => setWork(e.target.value)}
          maxLength={100}
          aria-describedby="st-work-help"
          autoComplete="off"
          required
        />
      </label>
      <p id="st-work-help">
        Use letters, digits and spaces only. Leave out customer details.
      </p>
      <div className="st-pair">
        <label>
          Quantity
          <input
            inputMode="numeric"
            value={count}
            onChange={(e) => setCount(e.target.value)}
            aria-describedby="st-limits"
            required
          />
        </label>
        <label>
          Unit price (USD)
          <input
            inputMode="decimal"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
            placeholder="0.00"
            aria-describedby="st-limits"
            required
          />
        </label>
      </div>
      <p id="st-limits">
        Use 1 to 100 whole units and up to two decimal places. The total must be
        $0.01 to $100.00.
      </p>
      <div className="st-total">
        Total <strong>{money(total)}</strong>
      </div>
      <button type="submit" disabled={!valid}>
        Create estimate
      </button>
    </form>
  );
}

function DirectInvoice({ save }: { save: (command: Write) => void }) {
  const [amount, setAmount] = useState('');
  const total_minor = cents(amount);
  return (
    <form
      onSubmit={(event) => {
        event.preventDefault();
        if (total_minor) save({ action: 'direct', total_minor });
      }}
    >
      <p>Create a separate invoice without an estimate.</p>
      <label>
        Direct invoice amount (USD)
        <input
          inputMode="decimal"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          placeholder="0.00"
          aria-describedby="st-direct-help"
          required
        />
      </label>
      <p id="st-direct-help">
        Enter $0.01 to $100.00 with up to two decimal places.
      </p>
      <div className="st-total">
        Total <strong>{money(total_minor)}</strong>
      </div>
      <button type="submit" disabled={!total_minor}>
        Create direct invoice
      </button>
    </form>
  );
}

export function StaffTest({ execute, onSignOut }: Props) {
  const [records, setRecords] = useState<{
    execute: Props['execute'];
    view: StaffView;
  } | null>(null);
  const [busy, setBusy] = useState(true);
  const [uncertain, setUncertain] = useState(false);
  const running = useRef<symbol | null>(null);
  const pending = useRef<Write | null>(null);
  const view = records?.execute === execute ? records.view : null;

  const run = useCallback(
    async (command: StaffCommand) => {
      // Keep an ambiguous write for comparison only. Recovery never resubmits it.
      if (running.current || (pending.current && command.action !== 'read'))
        return;
      const id = Symbol();
      running.current = id;
      if (command.action !== 'read') pending.current = command;
      setBusy(true);
      try {
        const result = await execute(command);
        if (id !== running.current) return;
        if (!confirmed(result, pending.current))
          throw Error('Unconfirmed TEST records');
        pending.current = null;
        setRecords({ execute, view: result });
        setUncertain(false);
      } catch {
        if (id !== running.current) return;
        setRecords(null);
        setUncertain(!!pending.current);
      } finally {
        if (id === running.current) {
          running.current = null;
          setBusy(false);
        }
      }
    },
    [execute],
  );

  useEffect(() => {
    // Only the current mount may request the initial view.
    let active = true;
    queueMicrotask(() => {
      if (active) void run({ action: 'read' });
    });
    return () => {
      active = false;
      running.current = null;
    };
  }, [run]);

  const { estimate, converted, direct } = view ?? {};
  const saved = [estimate, converted, direct].filter(Boolean).length;
  return (
    <main className="staff-test">
      <div className="st-bar">
        <strong>{productBrand.shortName}</strong>
        <button className="st-quiet" type="button" onClick={onSignOut}>
          Sign out
        </button>
      </div>
      <div className="st-intro">
        <div>
          <div className="st-kicker">Staff · TEST workspace</div>
          <h1>Estimates and invoices</h1>
          {view && <p>{view.company}</p>}
        </div>
        {view && (
          <div className="st-gate">
            <strong>Checkout disabled</strong>
            <p>Non-posting TEST invoices. No delivery or payments.</p>
          </div>
        )}
      </div>
      <div className="st-bar st-status">
        <span role="status">
          {busy
            ? 'Checking TEST records…'
            : view
              ? `${saved} of 3 records saved. Each can be created once per staff account.`
              : 'Records unavailable'}
        </span>
        <button
          className="st-quiet"
          type="button"
          disabled={busy}
          onClick={() => void run({ action: 'read' })}
        >
          Reload records
        </button>
      </div>
      {!view && !busy && (
        <p className="st-error" role="alert">
          {uncertain
            ? 'The save could not be confirmed. Reload records to check the result. This only reads saved records and will never repeat the request.'
            : 'Unable to verify access, saved records or disabled checkout. Reload records to check again.'}
        </p>
      )}
      {view && (
        <fieldset className="st-grid" disabled={busy} aria-label="TEST records">
          <section aria-labelledby="st-estimate">
            <div className="st-kicker">{estimate ? 'Saved' : 'New'}</div>
            <h2 id="st-estimate">Estimate</h2>
            {estimate ? (
              <RecordDetails
                row={estimate}
                source={`${estimate.description} · ${estimate.quantity} × ${money(estimate.unit_minor)}`}
              />
            ) : (
              <NewEstimate save={run} />
            )}
          </section>
          <section aria-labelledby="st-converted">
            <div className="st-kicker">
              {converted ? 'Saved' : estimate ? 'Ready' : 'Awaiting estimate'}
            </div>
            <h2 id="st-converted">Invoice from estimate</h2>
            {converted && estimate ? (
              <RecordDetails
                row={converted}
                source={`Converted from ${estimate.number}`}
              />
            ) : (
              <>
                <p>
                  {estimate
                    ? `Use the saved total from ${estimate.number}.`
                    : 'Create an estimate first. Its saved total will carry over to this invoice.'}
                </p>
                {estimate && (
                  <div className="st-total">
                    Total <strong>{money(estimate.total_minor)}</strong>
                  </div>
                )}
                <button
                  type="button"
                  disabled={!estimate}
                  onClick={() => {
                    if (estimate)
                      void run({
                        action: 'convert',
                        estimate_id: estimate.id,
                        version_id: estimate.version_id,
                      });
                  }}
                >
                  Convert to invoice
                </button>
              </>
            )}
          </section>
          <section aria-labelledby="st-direct">
            <div className="st-kicker">{direct ? 'Saved' : 'New'}</div>
            <h2 id="st-direct">Direct invoice</h2>
            {direct ? (
              <RecordDetails
                row={direct}
                source="Created independently of the estimate."
              />
            ) : (
              <DirectInvoice save={run} />
            )}
          </section>
        </fieldset>
      )}
    </main>
  );
}
