interface TituloSeccionProps {
  texto: string;
}

export default function TituloSeccion({ texto }: TituloSeccionProps) {
  return (
    <h1 className="text-3xl font-bold text-zinc-900 dark:text-zinc-50 mb-6">
      {texto}
    </h1>
  );
}
