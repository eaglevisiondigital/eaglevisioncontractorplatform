declare const Netlify: { env: { get(name: string): string | undefined } };
export function required(name: string) {
  const value = Netlify.env.get(name);
  if (!value) throw Error('Missing staging configuration');
  return value;
}

export async function inboxClient() {
  const url = new URL(required('NMI_TEST_DATABASE_URL'));
  const project = new URL(required('SUPABASE_URL'));
  if (
    project.protocol !== 'https:' ||
    !/^[a-z0-9]{20}\.supabase\.co$/.test(project.hostname) ||
    url.protocol !== 'postgresql:' ||
    url.hostname !== 'db.' + project.hostname ||
    (url.port && url.port !== '5432') ||
    url.pathname !== '/postgres' ||
    !/^propel_provider_[a-z0-9_]+$/.test(url.username) ||
    !url.password ||
    url.search ||
    url.hash
  )
    throw Error('Dedicated staging workload required');
  if (project.hostname !== required('NMI_TEST_PROJECT_REF') + '.supabase.co')
    throw Error('Unexpected project');
  const { Client } = await import('pg');
  return new Client({
    connectionString: url.href,
    ssl: {
      rejectUnauthorized: true,
      ca: required('NMI_TEST_DATABASE_CA_PEM'),
    },
    connectionTimeoutMillis: 5000,
    statement_timeout: 5000,
  });
}
