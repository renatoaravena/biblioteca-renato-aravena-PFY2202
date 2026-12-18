import { setupWorker } from 'msw/browser';
import { handlers } from './handlers';

// Mock usado en el navegador (desarrollo, Cypress y GitHub Pages)
export const worker = setupWorker(...handlers);
