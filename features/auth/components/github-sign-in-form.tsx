import React from "react";
import { Spinner } from "@/components/ui/spinner";
import { useFormStatus } from "react-dom";

function GithubIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path>
    </svg>
  );
}

function SubmitButton() {
  const { pending } = useFormStatus();
  let buttonLabel = "Sign in with GitHub";

  let buttonIcon = <GithubIcon />;

  if (pending) {
    buttonLabel = "Signing in...";
    buttonIcon = <Spinner className="mr-2 h-4 w-4 animate-spin" />;
  }

  return (
    <button
      type="submit"
      className="flex w-full items-center justify-center rounded-md bg-black px-3 py-2 text-sm font-semibold text-white shadow-sm hover:bg-gray-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black"
    >
      {buttonIcon}
      {buttonLabel}
    </button>
  );
}

export function GithubSignInForm({ callabckurl }: GithubSignInFormProps) {
  return (
    <form action={callabckurl} method="POST">
      <SubmitButton />
    </form>
  );
}
