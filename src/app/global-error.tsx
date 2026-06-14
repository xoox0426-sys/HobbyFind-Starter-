'use client';

import { useEffect } from 'react';

import './globals.css';

type GlobalErrorPageProps = {
  error: Error & { digest?: string };
  reset: () => void;
};

export default function GlobalErrorPage({
  error,
  reset,
}: GlobalErrorPageProps) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <html lang="ko">
      <body className="min-h-screen bg-white font-sans antialiased">
        <main className="mx-auto flex min-h-screen max-w-lg flex-col items-center justify-center px-6 py-16 text-center">
          <h1 className="text-2xl font-bold text-neutral-800">
            예기치 않은 오류가 발생했습니다
          </h1>
          <p className="mt-3 text-sm text-neutral-500">
            서비스에 일시적인 문제가 있습니다. 잠시 후 다시 시도해 주세요.
          </p>
          {process.env.NODE_ENV === 'development' && error.message ? (
            <p className="mt-6 w-full break-all rounded-md bg-neutral-100 px-3 py-2 text-left font-mono text-xs text-neutral-700">
              {error.message}
            </p>
          ) : null}
          <button
            type="button"
            onClick={reset}
            className="mt-8 inline-flex h-10 items-center justify-center rounded-md bg-neutral-900 px-4 text-sm font-medium text-white transition hover:bg-neutral-800"
          >
            다시 시도
          </button>
        </main>
      </body>
    </html>
  );
}
