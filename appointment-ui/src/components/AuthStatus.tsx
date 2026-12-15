
import { useEffect, useState } from "react";
import type { User } from "oidc-client-ts";
import { getCurrentUser, login, logout } from "../auth/auth";

function AuthStatus() {
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    getCurrentUser().then(setUser);
  }, []);

  if (!user) {
    return <div></div>;
  }

  return (
    <div>
      <span>Logged in as: {user.profile.email}</span>
      <button onClick={logout}>Logout</button>
    </div>
  );
}

export default AuthStatus;
