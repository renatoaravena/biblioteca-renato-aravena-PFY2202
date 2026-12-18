function Cargando({ mensaje = 'Cargando...' }) {
  return (
    <p role="status" className="py-16 text-center text-corteza">
      {mensaje}
    </p>
  );
}

export default Cargando;
