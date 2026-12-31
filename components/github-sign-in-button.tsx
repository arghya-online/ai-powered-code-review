"use client";

import { useState } from "react";
import { GitPullRequest, LoaderCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { signIn } from "@/lib/auth-client";

export function GitHubSignInButton() {
  const [isPending, setIsPending] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSignIn() {
    setIsPending(true);
    setError(null);

    try {
      const result = await signIn();

      if (result.error) {
        setError(result.error.message ?? "GitHub sign-in could not be started.");
        setIsPending(false);
      }
    } catch {
      setError("GitHub sign-in could not be started. Please try again.");
      setIsPending(false);
    }
  }

  return (
    <div>
      <Button
        className="h-11 w-full gap-2.5 rounded-xl bg-foreground text-background hover:bg-foreground/90"
        disabled={isPending}
        onClick={handleSignIn}
        size="lg"
      >
        {isPending ? (
          <LoaderCircle aria-hidden="true" className="size-4 animate-spin" />
        ) : (
          <GitPullRequest aria-hidden="true" className="size-4" />
        )}
        {isPending ? "Connecting to GitHub…" : "Continue with GitHub"}
      </Button>
      {error && (
        <p className="mt-3 text-center text-sm text-destructive" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}
