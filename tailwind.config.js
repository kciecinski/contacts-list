/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: 'var(--color-primary)',
        'primary-hover': 'var(--color-primary-hover)',
        accent: {
          DEFAULT: 'var(--color-accent)',
          light: 'var(--color-accent-light)',
          hover: 'var(--color-accent-hover)',
        },
        text: {
          primary: 'var(--color-text-primary)',
          secondary: 'var(--color-text-secondary)',
          muted: 'var(--color-text-muted)',
        },
        bg: {
          primary: 'var(--color-bg-primary)',
          card: 'var(--color-bg-card)',
          error: 'var(--color-bg-error)',
        },
        ring: {
          selected: 'var(--color-ring-selected)',
          hover: 'var(--color-ring-hover)',
        },
        error: {
          DEFAULT: 'var(--color-error)',
          hover: 'var(--color-error-hover)',
          text: 'var(--color-error-text)',
        },
      },
      boxShadow: {
        'card': 'var(--shadow-card)',
        'card-hover': 'var(--shadow-card-hover)',
      },
      borderRadius: {
        'default': 'var(--radius-default)',
      },
      transitionDuration: {
        'default': 'var(--transition-default)',
      },
    },
  },
  plugins: [],
}
