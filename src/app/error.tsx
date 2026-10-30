"use client";

import React, { useEffect } from "react";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { RotateCcw } from "lucide-react";

export default function ErrorBoundary({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    // Log unexpected errors internally
    console.error("Application execution error:", error);
  }, [error]);

  return (
    <div className="max-w-3xl mx-auto px-4 py-24 sm:py-32 text-center space-y-6">
      <Badge variant="terracotta" size="md">
        System Interruption
      </Badge>

      <h1 className="font-serif text-3xl sm:text-4xl font-bold text-[#1C1917]">
        Execution Exception Encountered
      </h1>

      <p className="text-sm sm:text-base text-[#57534E] leading-relaxed max-w-lg mx-auto">
        A client-side execution interruption occurred. The telemetry monitor has captured the exception diagnostic.
      </p>

      <div className="pt-4 flex items-center justify-center gap-4">
        <Button
          onClick={() => reset()}
          variant="primary"
          size="md"
          leftIcon={<RotateCcw className="h-4 w-4" />}
        >
          Re-initialize State
        </Button>
        <Button href="/" variant="secondary" size="md">
          Homepage
        </Button>
      </div>
    </div>
  );
}
