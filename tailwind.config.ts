// tailwind.config.ts //v4
import type { Config } from "tailwindcss";

export const config: Config = {
    content: [
        "./app/**/*.{ts,tsx,js,jsx}",
        "./pages/**/*.{ts,tsx,js,jsx}",
        "./components/**/*.{ts,tsx,js,jsx}",
    ],
    theme: {
        extend: {},
    },
    plugins: [],
};
