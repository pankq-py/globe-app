import GlobeComponent from './GlobeComponent';

export default function WorldPage() {
  return (
    <main className="container mx-auto p-4 min-h-screen flex flex-col items-center">
      <h3 className="text-3xl font-bold">Our Global Presence</h3>
      <GlobeComponent />
    </main>
  );
}
