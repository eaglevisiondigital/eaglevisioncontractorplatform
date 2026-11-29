import { createRoot } from 'react-dom/client';
import { InvoiceRehearsal } from './components/release/InvoiceRehearsal';

// The rehearsal is served by the development server at a loopback address.
if (
  import.meta.env.DEV &&
  ['localhost', '127.0.0.1', '[::1]'].includes(location.hostname)
) {
  createRoot(document.getElementById('root')!).render(<InvoiceRehearsal />);
}
