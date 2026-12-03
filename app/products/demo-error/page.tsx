import { connection } from "next/server";

export default async function DemoErrorPage() {
  await connection();

  throw new Error("Simulated server error");
}