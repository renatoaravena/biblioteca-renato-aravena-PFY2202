import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { HashRouter } from 'react-router-dom';
import { Provider } from 'react-redux';
import { ApolloProvider } from '@apollo/client';
import '@fontsource/lora/latin-600.css';
import '@fontsource/lora/latin-700.css';
import './index.css';
import App from './App';
import { crearCliente } from './graphql/client';
import { crearStore } from './store';
import { worker } from './mocks/browser';

async function iniciar() {
  // La app se muestra cuando el backend mock ya puede responder
  try {
    await worker.start({
      serviceWorker: { url: `${import.meta.env.BASE_URL}mockServiceWorker.js` },
      onUnhandledRequest: 'bypass',
    });
  } catch (error) {
    // eslint-disable-next-line no-console
    console.error('No se pudo iniciar el backend mock (MSW):', error);
  }

  // HashRouter evita el error 404 de GitHub Pages al recargar una página interna
  createRoot(document.getElementById('root')).render(
    <StrictMode>
      <Provider store={crearStore()}>
        <ApolloProvider client={crearCliente()}>
          <HashRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
            <App />
          </HashRouter>
        </ApolloProvider>
      </Provider>
    </StrictMode>
  );
}

iniciar();
