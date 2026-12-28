# Saul TEST staff preview

The ordinary staff workspace needs an active company. The non-posting TEST invoice writer needs an onboarding company. This opt-in page keeps Saul in onboarding and leaves the commercial workspace and its access policies unchanged. Its estimates contain one USD line, no tax and an issued TEST version. It has no commercial approval, delivery, checkout or payment action.

## Prepare a protected preview

1. Verify the exact PR head, isolated staging site, access protection, project reference and full Saul TEST organization UUID against the approved order. Stop on a mismatch. Verify checkout is disabled, the tenant is in onboarding and the single internal TEST customer has no contact or portal access.
2. Build only on the protected deploy preview for the PR branch. In addition to the existing isolated staging approval, supply the approved project reference in `EV_STAFF_TEST_PROJECT_REF`, its HTTPS origin in `VITE_SUPABASE_URL` and its publishable client key in `VITE_SUPABASE_PUBLISHABLE_KEY`. Keep all administrative credentials out of the build. The ordinary build omits `/test-staff/`.
3. Verify the installed TEST designations, checkout and invoice schema. In the isolated database only, apply `staff.sql` once as an operator. It installs an empty scope table and a checked command. No shared migration or automatic deployment installs it.
4. Confirm `saul-staff-613@example.invalid` is unused. Use Supabase Auth Admin `createUser` with `email_confirm: true` and a unique password in private secret management. Never send signup, invite or recovery mail. Stop if the address exists or the returned identity is ambiguous. Never insert Auth rows directly.
5. Run `staff-access.sql` once as an operator with bound parameters for the approved organization UUID, newly returned Auth UID and verified project reference, in that order. Require one returned run ID and expiry. The statement creates one estimator membership and a 30-minute authorization for that user. It cannot replace an existing membership.

## Verify and close

Use a fresh private browser session at the protected preview's `/test-staff/` path. Sign in and complete independent authenticator verification. Keep passwords, tokens, QR codes and authenticator data out of evidence. No command accepts a tenant, customer or staff ID. The database checks the confirmed user, active session, MFA level, issuer, expiry, staff role, no-contact customer, TEST onboarding state and disabled checkout for every read and write.

Capture the form before each action and saved record after each. Check the issued estimate, its matching conversion and an independent direct invoice with two null source fields. Reload and compare IDs, totals, financial records, outbox and checkout with the baseline. Use only non-contact synthetic descriptions. The three saves have one slot each. Resolve uncertain results by reading saved records.

Sign out and revoke the test session. Deactivate only this new membership by the recorded organization and user IDs and verify that it is inactive. Scope expiry closes preview access but does not itself deactivate a membership. Retire the synthetic identity through Auth Admin and keep the organization in onboarding. Preserve the TEST document history.

## Local checks

`npx vitest run tests/database/staff-test.test.ts` uses a disposable database with simulated claims. It covers membership creation, revocation, disabled checkout, source matching and independent invoices. Hosted sign-in and MFA require separate proof.
