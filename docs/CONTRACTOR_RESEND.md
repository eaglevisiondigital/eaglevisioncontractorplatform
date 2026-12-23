# Contractor staging sender

[Approved identity and DNS handoff](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/blob/ce1d6065aae2561fc709acc3259dbdd1a143cc90/docs/release/R20_3_INVOICE_SENDER_AND_PREVIEW.md#connected-sender-configuration)

The [staging profile](../config/staging/contractor-resend.json) belongs to Saul 2 Paul Builders LLC only.
It sets From to `Saul 2 Paul Builders and Gutters <billing@saul2paulgutters.com>`,
Reply-To to `info@saul2paulgutters.com` and the sending domain to `saul2paulgutters.com`.
Keep the organization ID, account binding, domain ID and credentials outside Git.
The profile confers no sending authority.

## Save and read back

The installed three-field command rejects `reply_to`. The [forward SQL](../server/communications/sender-reply-to.proposed.sql)
is the [proposal from #607](https://github.com/eaglevisiondigital/eaglevisioncontractorplatform/blob/6183fbfc9c52fd3e618e24f38d0c8c38a79525b7/server/communications/sender-reply-to.proposed.sql).
It is outside the migration queue. The tests apply it only to a disposable database.
It preserves staff authorization, tenant checks and audit behavior. A same-domain
legacy save preserves Reply-To. An explicit null or a change of domain without
a new address clears it. Every save clears prior verification.

After separate qualification of the staging schema and tenant, use the
[server adapter](../server/communications/contractor-resend.ts) with that tenant's
authorized AAL2 staff session. The older three-field form cannot set Reply-To.

```ts
await saveContractorSender(binding.organizationId, writer);
const result = await independentStaffSession.rpc('release_workspace', {
  p_org: binding.organizationId,
});
if (result.error || !result.data) throw Error('Staff readback required');
const profile = contractorSenderProfile(result.data, binding);
```

The writer calls `public.release_command` once with `configure_email` and all
four fields. Expect JSON null and confirm the same organization, four exact
values, `unverified` and null verification reference in a fresh staff session.
Reconcile uncertain writes through readback before considering another save.
The server supplies the independently reviewed organization, configuration ID,
version, provider account ID, domain ID and branding color in `binding`.

## DNS still pending

On December 23 the connected Resend account listed five domains and no match.
The designated account holder must establish the tenant binding and export
[GET /domains/{id}](https://resend.com/docs/api-reference/domains/get-domain)
for the exact sending domain. DNS queries were refused in the testing environment.
Neither observation establishes what is already in the authoritative zone.

| Purpose             | Owner and data to reconcile with the DNS owner                                                                                                                        |
| ------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| DKIM                | Every issued selector under `_domainkey.saul2paulgutters.com`, exact TXT public key or CNAME target and TTL. Preserve a bare `p=` value.                              |
| SPF                 | The exported Return-Path owner under `saul2paulgutters.com`, complete TXT policy and TTL. Reconcile an existing SPF policy at that owner into one record.             |
| Return-Path routing | The companion MX host, exact priority and TTL at the issued owner, or the provider's alias if issued. Preserve inbound mail MX records.                               |
| DMARC               | One TXT at `_dmarc.saul2paulgutters.com`. Candidate `v=DMARC1; p=quarantine; aspf=r; adkim=r` requires DNS-owner approval and TTL. Preserve stronger existing policy. |

For the single DKIM TXT plus SPF TXT/MX layout, place the raw export without
credentials in `.staging/domain.json`. Put the independently matched `domainId`,
approved DMARC TXT in `dmarc` and its TTL in `ttl` (strings) in
`.staging/review.json`. With Node 24, generate a private, headerless review sheet.

```sh
umask 077
node scripts/contractor-resend-dns.mts .staging/review.json .staging/domain.json
```

Columns are owner FQDN, type, value, TTL and MX priority. A blank TTL means
the provider omitted it. Resolve that with the zone owner. A different layout,
including aliases or multiple selectors, requires review of the full export.
The tool refuses partial output and never publishes DNS.

After independent approval of the records, `verifyContractorSender` checks the
saved staff workspace, tenant credential, fresh Resend domain ID, name,
sending capability and verified records against that approval. It requires
independent TXT and MX evidence. Reverify after a restart. The existing
notification preparation path keeps `delivery: 'disabled'` and
`providerRequest: null`. No message submission, webhook change, payment
activation or deployment is part of this setup.

## Local verification

```sh
npm test -- --maxWorkers 1 tests/database/release-sender-reply-to.test.ts \
  tests/contractor-resend.test.ts tests/resend-dns.test.ts \
  tests/communications-preparation.test.ts tests/provider-readiness.test.ts
```

PGlite reopens the on-disk profile. With the repository's disposable PostgreSQL
harness the test instead opens another session. Resend and DNS responses are
synthetic. These checks cannot establish live DNS, delivery or inbox placement.
