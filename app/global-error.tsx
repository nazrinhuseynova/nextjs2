"use client";

export default function GlobalError({
  reset,
}: {
  error: Error;
  reset: () => void;
}) {
  return (
    <html lang="en">
      <body style={{ fontFamily: "Arial, sans-serif", padding: 40 }}>
        <h1>Application Error</h1>

        <p>The application could not be loaded.</p>

        <button onClick={() => reset()}>Try Again</button>
      </body>
    </html>
  );
}