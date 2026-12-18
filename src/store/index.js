import { configureStore } from '@reduxjs/toolkit';
import librosReducer from './librosSlice';

// Se crea con una función para que cada prueba use un store limpio
export function crearStore() {
  return configureStore({ reducer: { libros: librosReducer } });
}
