export default function SSGPage() {
  const time = new Date().toISOString();

  return (
    <div>
      <h1 className="text-3xl font-bold">Static Site Generation</h1>
      <p className="mt-2">Build Time: {time}</p>
    </div>
  );
}