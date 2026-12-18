function Dato({ etiqueta, children }) {
  return (
    <div>
      <dt className="text-sm text-corteza">{etiqueta}</dt>
      <dd className="font-semibold tabular-nums">{children}</dd>
    </div>
  );
}

export default Dato;
