import { formatearFecha, normalizar } from './formato';

test('formatearFecha muestra día, mes y año', () => {
  expect(formatearFecha('2026-03-05')).toBe('05-03-2026');
});

test('normalizar quita tildes, mayúsculas y espacios sobrantes', () => {
  expect(normalizar('  Martín RIVAS ')).toBe('martin rivas');
});
