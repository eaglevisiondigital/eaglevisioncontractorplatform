import { vi } from 'vitest';
import type { BrandingClient } from '../server/communications/tenant-logo';
export function brandingFixture(org: string, file?: Blob) {
  const id = crypto.randomUUID();
  const company = {
    id: org,
    logo_document_id: file ? id : (null as string | null),
  };
  const doc = {
    organization_id: org,
    id,
    object_name: org + '/' + id,
    content_type: file?.type,
    scan_status: 'clean',
    byte_size: file?.size,
  };
  const download = vi.fn(async () => ({ data: file, error: null }));
  const client = {
    from: (name: string) => ({
      select() {
        return this;
      },
      eq() {
        return this;
      },
      async single() {
        return { data: name === 'organizations' ? company : doc, error: null };
      },
    }),
    storage: { from: () => ({ download }) },
  } as unknown as BrandingClient;
  return { client, company, doc, download };
}
