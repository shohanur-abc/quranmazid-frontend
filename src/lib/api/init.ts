import { initApiClient } from './http-client';

let initialized = false;

export const ensureApiClientInit = () => {
    if (initialized) return;

    const baseUrl =
        process.env.NEXT_PUBLIC_BACKEND_URL ||
        process.env.NEXT_PUBLIC_BASE_URL ||
        'http://localhost:5000';

    initApiClient(baseUrl);
    initialized = true;
};
