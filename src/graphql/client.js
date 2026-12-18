import { ApolloClient, HttpLink, InMemoryCache } from '@apollo/client';

// Se crea con una función para que cada prueba use un cliente con caché limpia
export function crearCliente() {
  return new ApolloClient({
    link: new HttpLink({ uri: '/graphql' }),
    cache: new InMemoryCache(),
  });
}
