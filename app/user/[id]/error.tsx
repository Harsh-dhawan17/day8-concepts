"use client";

type ErrorProps = {
  error: Error;
  reset: () => void;
};

export default function ErrorPage({ error, reset }: ErrorProps) {
  return (
    <div style={{ padding: 20 }}>
      <h1>Something Wrong</h1>
      <p>{error.message}</p>
      <button
        onClick={reset}
        style={{ marginTop: 10, padding: "6px 12px", border: "1px solid #000" }}
      >
        Try Again
      </button>
    </div>
  );
}
