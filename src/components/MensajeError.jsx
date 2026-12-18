function MensajeError({ mensaje }) {
  return (
    <div role="alert" className="rounded-md border border-ladrillo bg-papel p-4 text-ladrillo">
      <strong>Error:</strong> {mensaje}
    </div>
  );
}

export default MensajeError;
