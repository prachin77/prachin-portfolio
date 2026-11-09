"use client"

export default function GlobalError({
  reset,
}: {
  reset: () => void
}) {
  return (
    <html lang="en">
      <body>
        <main className="grid min-h-screen place-items-center bg-white px-6 text-center font-sans text-gray-950">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-gray-400">
              Error / 500
            </p>
            <h1 className="mt-3 text-3xl font-bold tracking-tight text-gray-950">
              Something went wrong.
            </h1>
            <button
              onClick={() => reset()}
              className="mt-6 inline-flex h-9 items-center rounded-md border border-gray-200 bg-white px-4 text-sm font-medium shadow-sm transition-colors hover:bg-gray-50"
            >
              Try again
            </button>
          </div>
        </main>
      </body>
    </html>
  )
}
