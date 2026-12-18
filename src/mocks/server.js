import { setupServer } from 'msw/node';
import { handlers } from './handlers';

// Mock usado por Jest
export const server = setupServer(...handlers);
