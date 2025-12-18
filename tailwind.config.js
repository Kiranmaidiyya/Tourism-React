/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                primary: {
                    DEFAULT: '#0ea5a4',
                    light: '#14b8a6',
                    hover: '#0f766e',
                },
                background: '#f8fafc',
                card: '#ffffff',
                text: '#111827',
                muted: '#6b7280',
            },
            fontFamily: {
                sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
            },
            borderRadius: {
                'xl': '14px',
            },
            boxShadow: {
                'custom': '0 8px 24px rgba(15, 23, 42, 0.08)',
                'custom-hover': '0 12px 32px rgba(15, 23, 42, 0.12)',
            }
        },
    },
    plugins: [],
}
