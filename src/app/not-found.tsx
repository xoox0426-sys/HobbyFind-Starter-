'use client';

import Link from 'next/link';
import { SearchX } from 'lucide-react';

import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';

export default function NotFoundPage() {
  return (
    <section className="mx-auto flex min-h-[60vh] max-w-lg items-center px-6 py-16">
      <Card className="w-full">
        <CardHeader className="text-center">
          <div className="mx-auto mb-4 flex size-12 items-center justify-center rounded-full bg-muted">
            <SearchX className="size-6 text-muted-foreground" />
          </div>
          <CardTitle>페이지를 찾을 수 없습니다</CardTitle>
          <CardDescription>
            요청하신 페이지가 존재하지 않거나 이동되었을 수 있습니다.
          </CardDescription>
        </CardHeader>
        <CardContent className="text-center">
          <p className="text-5xl font-bold text-muted-foreground">404</p>
        </CardContent>
        <CardFooter className="justify-center">
          <Button asChild>
            <Link href="/">홈으로 이동</Link>
          </Button>
        </CardFooter>
      </Card>
    </section>
  );
}
