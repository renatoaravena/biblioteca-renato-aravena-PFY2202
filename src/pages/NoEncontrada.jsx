import { Link } from 'react-router-dom';

function NoEncontrada() {
  return (
    <section className="py-16 text-center">
      <h1 className="text-3xl font-bold">Página no encontrada</h1>
      <Link to="/" className="mt-4 inline-block text-caoba underline underline-offset-4">
        Volver al inicio
      </Link>
    </section>
  );
}

export default NoEncontrada;
