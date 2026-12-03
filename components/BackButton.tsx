"use client";

import { useRouter } from "next/navigation";

import Button from "./ui/Button";

export default function BackButton() {
  const router = useRouter();

  return (
    <Button size="md" variant="outline" onClick={() => router.back()}>
      ← Go Back
    </Button>
  );
}