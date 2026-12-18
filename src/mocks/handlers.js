import { delay, graphql, http, HttpResponse } from 'msw';
import { graphql as ejecutarGraphql } from 'graphql';
import { listarLibros, resolvers, schema } from './resolvers';

export const handlers = [
  http.get('/api/libros', async () => {
    await delay();
    return HttpResponse.json(listarLibros());
  }),

  graphql.operation(async ({ query, variables }) => {
    await delay();
    const resultado = await ejecutarGraphql({
      schema,
      source: query,
      rootValue: resolvers,
      variableValues: variables,
    });
    return HttpResponse.json(resultado);
  }),
];
