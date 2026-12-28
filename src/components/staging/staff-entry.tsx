import { createRoot } from 'react-dom/client';

// Only the dedicated, gated build supplies this constant. Never initialize
// staff Auth from a raw dev entry or a misconfigured deployment.
declare const __STAFF_TEST_PROJECT__: string;
if (
  typeof __STAFF_TEST_PROJECT__ === 'string' &&
  import.meta.env.VITE_SUPABASE_URL ===
    'https://' + __STAFF_TEST_PROJECT__ + '.supabase.co' &&
  window.location.protocol === 'https:' &&
  window.location.pathname.startsWith('/test-staff/')
) {
  void import('./StaffSession').then(({ StaffSession }) => {
    createRoot(document.getElementById('root')!).render(<StaffSession />);
  });
}
