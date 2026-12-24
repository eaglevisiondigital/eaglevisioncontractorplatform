import { probe } from '../../server/payments/nmi-probe';
export const config = { path: '/api/payments/nmi/test-proof' };
export default async function handler(
  req: Request,
  ctx: {
    site: { id: string };
    deploy: { context: string; published: boolean };
  },
) {
  if (
    ctx?.site?.id !== '757117d4-e660-40f2-8076-ddd207237006' ||
    ctx.deploy?.context !== 'deploy-preview' ||
    ctx.deploy.published !== false ||
    req.method !== 'GET'
  )
    return new Response(null, { status: 403 });
  return Response.json(await probe(), {
    headers: { 'Cache-Control': 'no-store' },
  });
}
