import { connection } from "next/server";

export default async function SSRPage() {
  await connection();

  const time = new Date().toISOString();

  return (
    <div>
      <h1 className="text-3xl font-bold">Server-Side Rendering</h1>
      <p className="mt-2">Server Time: {time}</p>
    </div>
  );
}