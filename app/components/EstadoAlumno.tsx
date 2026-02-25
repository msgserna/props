interface EstadoAlumnoProps {
  activo: boolean;
}

export default function EstadoAlumno({ activo }: EstadoAlumnoProps) {
  return (
    <span
      className={`inline-block rounded-full px-3 py-1 text-xs font-semibold ${
        activo
          ? "bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-300"
          : "bg-red-100 text-red-700 dark:bg-red-900 dark:text-red-300"
      }`}
    >
      {activo ? "Activo" : "Inactivo"}
    </span>
  );
}
