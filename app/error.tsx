"use client";

import Link from "next/link";
import { useEffect } from "react";

export default function ErrorPage({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    // Surface the digest in the console; the page itself stays calm for visitors.
    console.error(error);
  }, [error]);

  return (
    <div className="sweep text-night flex min-h-dvh flex-col">
      <main className="mx-auto flex w-full max-w-[92rem] flex-1 flex-col items-start justify-center gap-6 px-5 pb-24 md:px-10">
        <p className="spec text-on-sweep-2 uppercase">Something went wrong</p>
        <h1 className="display text-[clamp(3.5rem,10vw,8rem)]">The forge stalled.</h1>
        <p className="text-on-sweep-2 max-w-md text-lg">
          The page hit an unexpected error. Try again, or head back home.
        </p>
        <div className="flex flex-wrap gap-3">
          <button
            type="button"
            onClick={reset}
            className="bg-night text-sheet inline-flex h-14 items-center rounded-full px-7 font-bold"
          >
            Try again
          </button>
          <Link
            href="/"
            className="border-night text-night inline-flex h-14 items-center rounded-full border px-7 font-bold"
          >
            Back to home
          </Link>
        </div>
        {error.digest ? <p className="spec text-on-sweep-2">Reference: {error.digest}</p> : null}
      </main>
    </div>
  );
}
