/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    darkMode: 'class',
    theme: {
        extend: {
            colors: {
                primary: {
                    light: '#3b82f6', // Blue-500
                    dark: '#2563eb', // Blue-600
                    hover: '#1d4ed8', // Blue-700
                },
                wednesday: {
                    bg: '#0a0a0a',
                    card: '#1a1a1a',
                    accent: '#6d28d9', // Deep purple
                    text: '#e5e5e5',
                    muted: '#a3a3a3',
                    border: '#262626'
                }
            }
        },
    },
    plugins: [],
}