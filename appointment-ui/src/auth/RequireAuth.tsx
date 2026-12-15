
import { useEffect, useState } from "react";
import { userManager } from "./oidc";

interface RequireAuthProps {
    children: React.ReactNode;
}

function RequireAuth({ children }: RequireAuthProps) {
    const [checking, setChecking] = useState(true);

    useEffect(() => {
        const checkAuth = async () => {
            const user = await userManager.getUser();

            if (!user || user.expired) {
                await userManager.signinRedirect();
                return;
            }

            setChecking(false);
        };

        checkAuth();
    }, []);

    if (checking) {
        return <div>Checking authentication...</div>;
    }

    return <>{children}</>;
}

export default RequireAuth;
