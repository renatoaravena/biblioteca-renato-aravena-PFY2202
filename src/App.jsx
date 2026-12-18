import { useEffect } from 'react';
import { Route, Routes, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Inicio from './pages/Inicio';
import Libros from './pages/Libros';
import LibroDetalle from './pages/LibroDetalle';
import Usuarios from './pages/Usuarios';
import NoEncontrada from './pages/NoEncontrada';

function App() {
  const { pathname } = useLocation();

  // Cada página se abre desde arriba
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-8 sm:px-6">
        <Routes>
          <Route path="/" element={<Inicio />} />
          <Route path="/libros" element={<Libros />} />
          <Route path="/libros/:id" element={<LibroDetalle />} />
          <Route path="/usuarios" element={<Usuarios />} />
          <Route path="*" element={<NoEncontrada />} />
        </Routes>
      </main>
      <footer className="border-t-4 border-roble bg-nogal px-4 py-5 text-center text-sm text-arce">
        Biblioteca Lecturas para Todos
      </footer>
    </div>
  );
}

export default App;
