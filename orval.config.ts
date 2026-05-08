import { defineConfig } from 'orval';

export default defineConfig({
    quranMazidApi: {
        input: {
            target: process.env.ORVAL_OPENAPI_URL || 'http://localhost:5000/docs-json',
        },
        output: {
            target: './src/lib/api/generated.ts',
            schemas: './src/lib/api/model',
            client: 'axios',
            override: {
                mutator: {
                    path: './src/lib/api/http-client.ts',
                    name: 'customInstance',
                },
            },
        },
    },
});
