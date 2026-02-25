interface AlumnoCardProps {
  nombre: string;
  curso: string;
  notaMedia?: number;
}

export default function AlumnoCard({ nombre, curso, notaMedia }: AlumnoCardProps) {
  return (
    <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-5 shadow-sm w-full">
      <p className="text-lg font-semibold text-zinc-900 dark:text-zinc-50">{nombre}</p>
      <p className="text-sm text-zinc-500 dark:text-zinc-400 mt-1">Curso: {curso}</p>
      <p className="text-sm text-zinc-600 dark:text-zinc-300 mt-2">
        Nota media:{" "}
        <span className="font-medium">
          {notaMedia !== undefined ? notaMedia : "Sin evaluar"}
        </span>
      </p>
    </div>
  );
}
