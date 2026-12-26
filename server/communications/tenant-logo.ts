import type { SupabaseClient } from '@supabase/supabase-js';
import type { Database } from '../../src/lib/database.types';
import { sha256, uuid } from '../providers/safety';

export type BrandingClient = Pick<SupabaseClient<Database>, 'from' | 'storage'>;

// Use the authorized tenant reader. Never put a bucket URL or a token in email.
export async function tenantEmailLogo(client: BrandingClient, org: string) {
  if (!uuid.test(org)) throw Error('Invalid branding tenant');
  const company = await client
    .from('organizations')
    .select('id,logo_document_id')
    .eq('id', org)
    .single();
  if (company.error || company.data?.id !== org)
    throw Error('Branding unavailable');
  const id = company.data.logo_document_id;
  if (id === null) return null;
  if (!uuid.test(id)) throw Error('Invalid logo ID');
  const result = await client
    .from('documents')
    .select('id,organization_id,object_name,scan_status,content_type,byte_size')
    .eq('organization_id', org)
    .eq('id', id)
    .eq('scan_status', 'clean')
    .single();
  const d = result.data;
  if (
    result.error ||
    !d ||
    d.organization_id !== org ||
    d.id !== id ||
    d.object_name !== org + '/' + id ||
    d.scan_status !== 'clean' ||
    !['image/png', 'image/jpeg', 'image/webp'].includes(d.content_type) ||
    !Number.isSafeInteger(d.byte_size) ||
    d.byte_size < 1 ||
    d.byte_size > 10485760
  )
    throw Error('Clean tenant logo required');
  const file = await client.storage
    .from('company-documents')
    .download(d.object_name);
  if (
    file.error ||
    !file.data ||
    file.data.type !== d.content_type ||
    file.data.size !== d.byte_size
  )
    throw Error('Logo storage mismatch');
  const bytes = Buffer.from(await file.data.arrayBuffer());
  const { default: sharp } = await import('sharp');
  const image = sharp(bytes, { limitInputPixels: 25000000, failOn: 'warning' });
  const meta = await image.metadata();
  if ('image/' + meta.format !== d.content_type || (meta.pages ?? 1) !== 1)
    throw Error('Invalid logo image');
  const png = await image
    .rotate()
    .resize({
      width: 360,
      height: 152,
      fit: 'inside',
      withoutEnlargement: true,
    })
    .png()
    .toBuffer({ resolveWithObject: true });
  return {
    width: Math.min(
      180,
      png.info.width,
      Math.max(1, Math.round((76 * png.info.width) / png.info.height)),
    ),
    attachment: {
      filename: 'company-logo.png',
      contentType: 'image/png',
      contentId: 'logo-' + sha256(png.data),
      content: png.data.toString('base64'),
    },
  };
}
