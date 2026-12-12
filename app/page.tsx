import Link from 'next/link';

export default function Page() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-6 p-8">
      <h1 className="text-3xl font-bold">
        Catálogo de Simuladores - Creado por Matías
      </h1>
      <Link
        href="/juego"
        className="rounded-lg bg-green-600 px-6 py-3 text-lg font-semibold text-white hover:bg-green-700"
      >
        Jugar Selva Inc
      </Link>
    </main>
  );
}