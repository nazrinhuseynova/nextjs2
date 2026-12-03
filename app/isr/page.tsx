export const revalidate = 15;

export default function ISRPage() {
  const time = new Date().toISOString();

  return (
    <div>
      <h1 className="text-3xl font-bold">Incremental Static Regeneration</h1>
      <p className="mt-2">Generated Time: {time}</p>
      <p>Revalidation interval: 15 seconds</p>
    </div>
  );
}