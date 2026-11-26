// NusaData — entry point. The whole site is static files; this module just
// starts the router in views.js once the document is ready.
import { startSite } from './views.js';

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', startSite);
} else {
  startSite();
}
