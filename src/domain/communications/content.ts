/** Pure formatting only. No recipient lookup, sender evidence, outbox or transport. */
export function escapeCommunicationText(value: string) {
  return value.replace(
    /[&<>"']/g,
    (c) =>
      ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[
        c
      ]!,
  );
}
type InlineLogo = { width: number; attachment: { contentId: string } };
export function emailLogoHtml(logo?: InlineLogo | null) {
  if (!logo) return '';
  const {
    width,
    attachment: { contentId },
  } = logo;
  if (
    !/^logo-[a-f0-9]{64}$/.test(contentId) ||
    !Number.isInteger(width) ||
    width < 1 ||
    width > 180
  )
    throw Error('Invalid inline logo');
  // Adjacent visible company name provides the accessible label.
  return `<img src="cid:${contentId}" width="${width}" alt="" style="display:block;width:${width}px;max-width:100%;height:auto;margin:0 0 12px" />`;
}
export function brandedCommunicationHtml(
  subject: string,
  company: string,
  color: string,
  escapedContent: string,
  logo?: InlineLogo | null,
) {
  if (!/^#[a-f0-9]{6}$/i.test(color)) throw Error('Invalid branding color');
  return `<!doctype html><html lang="en"><head><meta charset="utf-8"><title>${escapeCommunicationText(subject)}</title></head><body><main style="border-top:4px solid ${color}">${emailLogoHtml(logo)}<h1>${escapeCommunicationText(company)}</h1>${escapedContent}</main></body></html>`;
}
