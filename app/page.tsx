import TituloSeccion from "./components/TituloSeccion";
import AlumnoCard from "./components/AlumnoCard";
import EstadoAlumno from "./components/EstadoAlumno";

export default function Home() {
  return (
    <main className="min-h-screen bg-zinc-50 dark:bg-zinc-950 px-6 py-12">
      <div className="mx-auto max-w-xl flex flex-col gap-6">
        <TituloSeccion texto="Listado de alumnos" />

        <div className="flex flex-col gap-2">
          <AlumnoCard nombre="Ana" curso="DAW" notaMedia={8.5} />
          <EstadoAlumno activo={true} />
        </div>

        <div className="flex flex-col gap-2">
          <AlumnoCard nombre="Luis" curso="DAM" />
          <EstadoAlumno activo={false} />
        </div>
      </div>
    </main>
  );
}
