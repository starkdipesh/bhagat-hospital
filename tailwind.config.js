/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        hospital: {
          bg: 'rgb(var(--color-background) / <alpha-value>)',
          surface: 'rgb(var(--color-surface) / <alpha-value>)',
          surfaceElevated: 'rgb(var(--color-surface-soft) / <alpha-value>)',
          border: 'rgb(var(--color-border) / <alpha-value>)',
          borderGlow: 'rgb(var(--color-brand) / <alpha-value>)',
          navy: 'rgb(var(--color-primary) / <alpha-value>)',
          cyan: 'rgb(var(--color-brand) / <alpha-value>)',
          cyanGlow: 'rgb(var(--color-brand-light) / <alpha-value>)',
          teal: 'rgb(var(--color-brand-light) / <alpha-value>)',
          light: 'rgb(var(--color-primary) / <alpha-value>)',
          muted: 'rgb(var(--color-secondary) / <alpha-value>)',
          emergency: 'rgb(var(--color-emergency) / <alpha-value>)',
          emergencyGlow: 'rgb(var(--color-emergency) / <alpha-value>)'
        }
      },
      fontFamily: {
        sans: ['"Instrument Sans"', 'Inter', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
        display: ['"Instrument Serif"', 'Georgia', 'serif']
      },
      boxShadow: {
        'glow-cyan': '0 4px 16px rgba(31, 27, 22, 0.06)',
        'glow-cyan-sm': '0 2px 8px rgba(31, 27, 22, 0.05)',
        'glow-coral': '0 4px 14px rgba(220, 38, 38, 0.14)',
        'glass': '0 2px 12px rgba(31, 27, 22, 0.05)'
      },
      animation: {
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'heartbeat': 'heartbeat 1.25s ease-in-out infinite',
        'float': 'float 6s ease-in-out infinite'
      },
      keyframes: {
        heartbeat: {
          '0%, 100%': { transform: 'scale(1)' },
          '14%': { transform: 'scale(1.12)' },
          '28%': { transform: 'scale(1)' },
          '42%': { transform: 'scale(1.08)' },
          '70%': { transform: 'scale(1)' }
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-12px)' }
        }
      }
    },
  },
  plugins: [],
}
