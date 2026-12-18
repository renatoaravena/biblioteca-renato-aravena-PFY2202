import { formatearFecha } from './formato';

test('formatearFecha muestra día, mes y año', () => {
  expect(formatearFecha('2026-03-05')).toBe('05-03-2026');
});
