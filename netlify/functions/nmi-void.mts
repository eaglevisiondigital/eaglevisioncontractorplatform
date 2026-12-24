import { voidSale } from '../../server/payments/nmi-void';
import { inboxClient, required } from '../../server/payments/nmi-preview';
import { constantEqual, uuid } from '../../server/providers/safety';
declare const Netlify: { env: { get(name: string): string | undefined } };
export const config = { path: '/api/payments/nmi/void' };
type Context = {
  site: { name: string; id: string };
  deploy: { context: string; published: boolean };
};
export default async function handler(req: Request, ctx: Context) {
  const reply = (status: number) =>
    new Response(null, { status, headers: { 'Cache-Control': 'no-store' } });
  if (
    ctx?.site?.id !== '757117d4-e660-40f2-8076-ddd207237006' ||
    ctx.site.name !== 'eaglevision-contractor-staging' ||
    ctx.deploy?.context !== 'deploy-preview' ||
    ctx.deploy.published !== false
  )
    return reply(403);
  if (req.method !== 'POST') return reply(405);
  if (req.body || new URL(req.url).search) return reply(400);
  const auth = Netlify.env.get('NMI_TEST_VOID_AUTH');
  if (
    !auth ||
    auth.length < 32 ||
    !constantEqual(req.headers.get('authorization') ?? '', 'Bearer ' + auth)
  )
    return reply(401);
  try {
    const get = (name: string) => required('NMI_TEST_' + name);
    if (
      get('SITE_ID') !== ctx.site.id ||
      get('MODE') !== 'sandbox' ||
      get('PARTNER_ID') !== '24673' ||
      get('PARENT_GATEWAY_ID') !== '1370122' ||
      get('VOID_CONTRACT') !== 'verified-pending-voided-v5'
    )
      return reply(403);
    const organizationId = get('ORGANIZATION_ID'),
      merchantConfigId = get('MERCHANT_ID');
    if (!uuid.test(organizationId) || !uuid.test(merchantConfigId))
      return reply(403);
    const scope = {
      organizationId,
      merchantConfigId,
      provider: 'nmi' as const,
      mode: 'sandbox' as const,
    };
    const target = {
      invoiceId: get('VOID_INVOICE_ID'),
      captureKey: get('VOID_CAPTURE_KEY'),
      transactionId: get('VOID_TRANSACTION_ID'),
      amountMinor: Number(get('VOID_AMOUNT_MINOR')),
    };
    const client = await inboxClient();
    try {
      await client.connect();
      const write = async (op: string, action: string | null) => {
        const r = await client.query(
          'select private.nmi_test_void_control($1,$2,$3,$4,$5,$6,$7,$8) as ok',
          [
            organizationId,
            merchantConfigId,
            target.captureKey,
            target.invoiceId,
            target.transactionId,
            target.amountMinor,
            op,
            action,
          ],
        );
        return r.rows.length === 1 && r.rows[0].ok === true;
      };
      const result = await voidSale(
        {
          ...scope,
          approvalReference: get('VOID_APPROVAL'),
          approvedUntil: get('VOID_EXPIRY'),
        },
        { ...scope, processorId: get('PROCESSOR_ID'), apiKey: get('API_KEY') },
        target,
        {
          claim: () => write('claim', null),
          finish: async (state, action) => {
            if (!(await write(state, action))) throw Error();
          },
        },
        fetch,
      );
      return reply(
        result === 'voided' ? 204 : result === 'unknown' ? 202 : 409,
      );
    } finally {
      await client.end();
    }
  } catch {
    return reply(503);
  }
}
