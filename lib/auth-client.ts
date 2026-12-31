import { createAuthClient } from "better-auth/client";
const authClient = createAuthClient();

const signIn = async () => {
  return authClient.signIn.social({
    provider: "github",
  });
};

export { authClient, signIn };
