import { userManager } from "./oidc";

export async function login() {
  await userManager.signinRedirect();
}

export async function handleLoginCallback() {
  return await userManager.signinRedirectCallback();
}

export async function logout() {
  await userManager.signoutRedirect();
}

export async function getCurrentUser() {
  return await userManager.getUser();
}
