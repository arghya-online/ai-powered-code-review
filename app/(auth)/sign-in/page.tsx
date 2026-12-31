import React from "react";
import type { Metadata } from "next";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

import {
  Field,
  FieldDescription,
  FieldGroup,
  FieldSet,
} from "@/components/ui/field";

export const metadata: Metadata = {
  title: "Sign In",
  description: "Sign in to your account",
};

type SigninPageProps = {
  searchParams: Promise<{ callbackUrl?: string }>;
};

const SignInPage = async ({ searchParams }: SigninPageProps) => {
  return(
    <div className="flex min-h-screen flex-col items-center justify-center">
      <Card className="w-[350px]">
        <CardContent className="grid gap-4">
        <CardHeader>
          <CardTitle className="text-center">Sign In</CardTitle>
          <CardDescription className="text-center">
            Sign in to your account
          </CardDescription>
        </CardHeader>
      </CardContent>
      <FieldSet>
        <FieldGroup>
          <Field>
            <GithubSignInForm{callbackUrl}/>
            <FieldDescription>
              We will never share your email with anyone else.
            </FieldDescription>
          </Field>
        </FieldGroup>
      </FieldSet>
      </Card>
    </div>

  )
};

export default SignInPage;
