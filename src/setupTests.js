import '@testing-library/jest-dom';
import { server } from './mocks/server';

// jsdom no implementa scrollTo
window.scrollTo = jest.fn();

beforeAll(() => server.listen({ onUnhandledRequest: 'error' }));
afterEach(() => server.resetHandlers());
afterAll(() => server.close());
