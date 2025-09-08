/** @type {import('tailwindcss').Config} */
const config = {
    darkMode: ["class"],
    content: ["./src/**/*.{html,js,svelte,ts}"],
    safelist: ["dark"],
    theme: {
        container: {
            center: true,
            padding: "2rem",
            screens: {
                "2xl": "1400px"
            }
        },
        extend: {
			colors: {
                // MUARS Color System
                'muars-primary': 'var(--muars-primary)',
                'muars-secondary': 'var(--muars-secondary)', 
                'muars-dark': 'var(--muars-dark)',
                'muars-darker': 'var(--muars-darker)',
                'muars-accent': 'var(--muars-accent)',
                'muars-accent-light': 'var(--muars-accent-light)',
                'muars-surface': 'var(--muars-surface)',
                'muars-surface-light': 'var(--muars-surface-light)',
                'muars-text': 'var(--muars-text)',
                'muars-text-muted': 'var(--muars-text-muted)',
                'muars-border': 'var(--muars-border)',
                
                // Legacy colors for compatibility
                'primary': 'var(--primary)',
                'background': 'var(--background)',
                'secondary': 'var(--secondary)',
                'tertiary': 'var(--tertiary)',
                'foreground': 'var(--foreground)',
                'foreground-invert': 'var(--foreground-invert)',
                'foreground-light': 'var(--foreground-light)',
                'foreground-secondary': 'var(--foreground-secondary)',
                'border': 'var(--border)',
                'btn-active': 'var(--btn-active)',
                'seperator': 'var(--seperator)',
                'window-outline': 'var(--window-outline)',
                'browser-window-dots': 'var(--browser-window-dots)',
                'browser-window-search': 'var(--browser-window-search)',
                'browser-window-ribbon': 'var(--browser-window-ribbon)',
                'browser-window-foreground': 'var(--browser-window-foreground)',
                'browser-window-background': 'var(--browser-window-background)',
                'terminal-window-dots': 'var(--terminal-window-dots)',
                'terminal-window-ribbon': 'var(--terminal-window-ribbon)',
                'terminal-window-background': 'var(--terminal-window-background)',
                'terminal-window-foreground': 'var(--terminal-window-foreground)',
                'slider-empty': 'var(--slider-empty)',
                'slider-filled': 'var(--slider-filled)',
                'slider-thumb': 'var(--slider-thumb)',
                'monologue-background': 'var(--monologue-background)',
                'monologue-outline': 'var(--monologue-outline)',
            },
            fontFamily: {
                sans: ["Inter", "Helvetica", "Arial", "sans-serif"]
            }
        }
    },
};

export default config;