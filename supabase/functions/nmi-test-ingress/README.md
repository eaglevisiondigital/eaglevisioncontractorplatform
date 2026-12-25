# NMI TEST webhook

Deploy only to the designated Contractor internal development project. Verify the exact project ref with a read-only project lookup before any database work. Keep Netlify team SSO in place. This Edge Function receives callbacks directly. It does not proxy requests to the preview.

Only this function uses NMI Webhook-Signature in place of a Supabase user JWT. HMAC authenticates the nonce and exact body before decoding. Only the scoped event identifier and digest enter the existing restricted payment inbox. Never use a client, owner or service-role database connection. No event has authority to post a payment.

The Edge Function bundle contains index.ts, handler.ts, self-check.ts, deno.json and the existing server/payments/response-json.ts. When staging a flat bundle, copy the decoder unchanged and update its import in handler.ts to ./response-json.ts.

The isolated startup check generates its own temporary signing material and uses an in-memory recorder. It checks a valid event, an exact duplicate and an altered body. It does not configure the external receiver or contact the gateway.

## Activation

After independent partner verification, supply NMI_TEST_WEBHOOK_SECRET, NMI_TEST_MODE, NMI_TEST_PARTNER_ID, NMI_TEST_PARENT_GATEWAY_ID, NMI_TEST_ORGANIZATION_ID, NMI_TEST_MERCHANT_ID, NMI_TEST_PROJECT_REF, NMI_TEST_DATABASE_URL and NMI_TEST_DATABASE_CA_PEM through the TEST project's secret manager. Use a dedicated sandbox signing identity, a verified merchant configuration and an active, scoped payment workload. Never substitute live signing material. Configuration labels alone cannot attest merchant ownership.

Register the TEST callback only through the authorized partner. Confirm the signed event ID and digest in the inbox. An exact duplicate must return 204 without a second row. A conflicting replay must never receive a success acknowledgment. A 503 means configuration, storage or acknowledgment is unresolved. Reconcile the original event before making any financial conclusion.
