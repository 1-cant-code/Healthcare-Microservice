
import { UserManager } from "oidc-client-ts";

export const userManager = new UserManager({
  authority: "http://localhost:4005",
  client_id: "appointment-ui",

  response_type: "code",
  scope: "openid profile email",

  redirect_uri: "http://localhost:5174/callback",
  post_logout_redirect_uri: "http://localhost:5174/",
});
