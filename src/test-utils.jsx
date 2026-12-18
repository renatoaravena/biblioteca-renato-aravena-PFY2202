import { render } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { Provider } from 'react-redux';
import { ApolloProvider } from '@apollo/client';
import { crearCliente } from './graphql/client';
import { crearStore } from './store';

// Renderiza con los mismos proveedores que main.jsx, partiendo en la ruta indicada
export function renderizar(ui, { ruta = '/' } = {}) {
  return render(
    <Provider store={crearStore()}>
      <ApolloProvider client={crearCliente()}>
        <MemoryRouter
          initialEntries={[ruta]}
          future={{ v7_startTransition: true, v7_relativeSplatPath: true }}
        >
          {ui}
        </MemoryRouter>
      </ApolloProvider>
    </Provider>
  );
}
