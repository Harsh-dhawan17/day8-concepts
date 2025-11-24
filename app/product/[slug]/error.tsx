"use client";

type ErrorProps = {
  error: Error;
  reset: () => void;
};

export default function ProductError({ error, reset }: ErrorProps) {
  return (
    <div style={{ padding: 20 }}>
      <h1>Product page crashed </h1>
      <p>{error.message}</p>
      <button onClick={reset}>Retry</button>
    </div>
  );
}
