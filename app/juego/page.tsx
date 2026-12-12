export default function Juego() {
  return (
    <main className="fixed inset-0 h-screen w-screen overflow-hidden bg-black">
      <iframe
        src="/selva-inc/index.html"
        className="h-full w-full border-0"
        title="Selva Inc"
      />
    </main>
  );
}