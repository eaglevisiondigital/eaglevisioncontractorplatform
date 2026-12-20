# Stripe TEST webhook

The draft Netlify function `stripe-webhook` accepts `POST /api/webhooks/stripe` on an unpublished, site-bound staging Deploy Preview. It accepts one Stripe sandbox's direct-account snapshot events. Connect, organization, thin and live events are outside its scope.

The receiver verifies Stripe's v1 HMAC-SHA256 signature over the timestamp and raw body with a timing-safe comparison and a five-minute window. It also checks future timestamps, rejects duplicate JSON members and requires `livemode` to be the boolean `false`. The handler takes tenant and merchant identity only from server configuration. It passes the event ID and SHA-256 digest to the existing private sandbox inbox. It never charges, refunds, updates an invoice, sends a receipt or forwards a payload.

## Configuration for a reviewed staging build

Use Netlify's **Deploy Previews** context and **Functions** scope on the designated staging site. Never commit credentials or enable them for untrusted previews. A new protected build is required after configuration changes. Keep team login enabled. Stripe cannot perform an interactive Netlify login, so direct external delivery remains blocked until a separately reviewed ingress path exists.

| Variable                      | Source                                                                                                                                                                                                                                                      |
| ----------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `STRIPE_WEBHOOK_SECRET`       | Signing secret for this exact sandbox destination in Stripe Workbench → Webhooks. Keep it secret and separate from Stripe API keys and CLI forwarding secrets.                                                                                              |
| `STRIPE_TEST_SITE_ID`         | Netlify project ID from the approved staging site's project information.                                                                                                                                                                                    |
| `SUPABASE_URL`                | Development project URL from Supabase Connect. The direct database hostname must match this project.                                                                                                                                                        |
| `STRIPE_TEST_ORGANIZATION_ID` | Confirmed development organization UUID.                                                                                                                                                                                                                    |
| `STRIPE_TEST_MERCHANT_ID`     | Its own approved sandbox merchant configuration UUID with provider `stripe`, bound to the account that owns this signing secret. Never reuse an NMI binding.                                                                                                |
| `STRIPE_TEST_DATABASE_URL`    | Secret direct PostgreSQL connection URI for a dedicated development payment workload login issued by the database operator. Use a `propel_provider_` role and the project's direct Postgres host, port 5432, database `postgres`, with no query parameters. |
| `STRIPE_TEST_DATABASE_CA_PEM` | Development project's CA certificate from Supabase database SSL settings.                                                                                                                                                                                   |

The workload needs a current, merchant-scoped payment lease and access to `private.sandbox_gateway_control`. The existing database checks the login, scope, time, approval and provider. The function creates no roles, leases, grants or merchants. It needs no Stripe API key.

## Verification

Run `npm test -- tests/stripe-test-webhook.test.ts tests/database/stripe-test-inbox.test.ts` for synthetic HTTP tests and disposable database tests. A 204 means the insert or an exact duplicate was acknowledged. A 400 indicates invalid input, a 403 rejects the deployment context and a 405 rejects the method. A 503 leaves configuration or durability unconfirmed. Reconcile the original event ID and digest before any manual action. A conflicting digest never replaces an existing receipt. These local tests provide no evidence of hosted delivery.
