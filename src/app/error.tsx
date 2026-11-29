"use client";

import { AlertTriangle, ArrowLeft, RotateCcw } from "lucide-react";
import Link from "next/link";
import { useEffect } from "react";

import { Button } from "@/components/ui/button";

type Props = {
  error: Error & { digest?: string };
  reset: () => void;
};

export default function Error({ error, reset }: Props) {
  useEffect(() => {
    // Log the error to the console (or an error reporting service)
    console.error(error);
  }, [error]);

  return (
    <main className="mx-auto flex min-h-[60vh] max-w-md flex-col items-center justify-center gap-4 px-4 text-center">
      <div className="rounded-full bg-orange-100 p-4">
        <AlertTriangle className="size-8 text-orange-600" />
      </div>

      <h1 className="text-2xl font-bold tracking-tight">
        Something went wrong
      </h1>

      <p className="text-sm text-muted-foreground">
        We couldn&apos;t load this page. Please try again, or go back to the
        menu.
      </p>

      <div className="flex gap-2">
        <Button
          variant="ghost"
          nativeButton={false}
          render={<Link href="/menu" />}
        >
          <ArrowLeft />
          Back to menu
        </Button>
        <Button
          onClick={reset}
          className="bg-orange-600 text-white hover:bg-orange-600/90"
        >
          <RotateCcw />
          Try again
        </Button>
      </div>
    </main>
  );
}