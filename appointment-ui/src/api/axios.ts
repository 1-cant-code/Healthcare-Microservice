
import axios from "axios";
import { userManager } from "../auth/oidc";

export const api = axios.create({
    baseURL: import.meta.env.VITE_API_BASE_URL,
    headers: {
        "Content-Type": "application/json",
    },
});

api.interceptors.request.use(async (config) => {
    const user = await userManager.getUser();

    if (user && !user.expired) {
        config.headers.Authorization = `Bearer ${user.access_token}`;
    }

    return config;
});
