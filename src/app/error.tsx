'use client';

import { useEffect } from 'react';
import Link from 'next/link';
import { AlertCircle } from 'lucide-react';

import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';

type ErrorPageProps = {
  error: Error & { digest?: string };
  reset: () => void;
};

export default function ErrorPage({ error, reset }: ErrorPageProps) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <section className="mx-auto flex min-h-[60vh] max-w-lg items-center px-6 py-16">
      <Card className="w-full">
        <CardHeader className="text-center">
          <div className="mx-auto mb-4 flex size-12 items-center justify-center rounded-full bg-destructive/10">
            <AlertCircle className="size-6 text-destructive" />
          </div>
          <CardTitle>문제가 발생했습니다</CardTitle>
          <CardDescription>
            페이지를 불러오는 중 오류가 발생했습니다. 잠시 후 다시 시도해
            주세요.
          </CardDescription>
        </CardHeader>
        <CardContent className="text-center text-sm text-muted-foreground">
          {process.env.NODE_ENV === 'development' && error.message ? (
            <p className="break-all rounded-md bg-muted px-3 py-2 text-left font-mono text-xs">
              {error.message}
            </p>
          ) : null}
        </CardContent>
        <CardFooter className="flex justify-center gap-3">
          <Button type="button" onClick={reset}>
            다시 시도
          </Button>
          <Button variant="outline" asChild>
            <Link href="/">홈으로 이동</Link>
          </Button>
        </CardFooter>
      </Card>
    </section>
  );
}
