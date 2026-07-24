"use client";

type ErrorProps = {
  error: Error;
  reset: () => void;
};

export default function Error({ error, reset }: ErrorProps) {
  return (
    <div>
      <h2>Une erreur est survenue.</h2>

      <p>{error.message}</p>

      <button onClick={reset}>
        Réessayer
      </button>
    </div>
  );
}