import { Link, NavLink } from 'react-router-dom';

const enlaces = [
  { ruta: '/', texto: 'Inicio' },
  { ruta: '/libros', texto: 'Libros' },
  { ruta: '/usuarios', texto: 'Usuarios' },
];

const claseEnlace = ({ isActive }) =>
  `border-b-2 py-1 transition-colors hover:text-miel ${
    isActive ? 'border-miel text-miel' : 'border-transparent text-crema'
  }`;

function Navbar() {
  return (
    <header className="border-b-4 border-roble bg-nogal">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-x-6 gap-y-2 px-4 py-4 sm:px-6">
        <Link to="/" className="flex items-center gap-3 font-titulo text-xl font-bold text-crema">
          <svg viewBox="0 0 32 24" className="h-6 w-8 fill-miel" aria-hidden="true">
            <path d="M15 4C11 2 6 1 1 1v19c5 0 10 1 14 3zM17 4c4-2 9-3 14-3v19c-5 0-10 1-14 3z" />
          </svg>
          Lecturas para Todos
        </Link>
        <nav aria-label="Principal" className="flex gap-6">
          {enlaces.map(({ ruta, texto }) => (
            <NavLink key={ruta} to={ruta} end={ruta === '/'} className={claseEnlace}>
              {texto}
            </NavLink>
          ))}
        </nav>
      </div>
    </header>
  );
}

export default Navbar;
