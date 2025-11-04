/** @type {import('tailwindcss').Config} */
import { spacing, typography } from './theme';
module.exports = {
  darkMode: 'class', 
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // ...colors
        // use CSS variables (these will be defined in globals.css)
        primary: 'var(--color-primary)',
        'primary-light': 'var(--color-primary-light)',
        'primary-medium': 'var(--color-primary-medium)',
        secondary: 'var(--color-secondary)',
        'secondary-light': 'var(--color-secondary-light)',
        'secondary-dark': 'var(--color-secondary-dark)',
        accent: 'var(--color-accent)',
        background: 'var(--color-background)',
        'background-light': 'var(--color-background-light)',
        'background-dark': 'var(--color-background-dark)',
        shadow: 'var(--color-shadow)',
        ratings: 'var(--color-ratings)',
        
        // primary: colors.primary,
        // secondary: colors.secondary,
        // background: colors.background,
        // text: colors.text,
        // border: colors.border,
      },
       spacing: {
        ...spacing,
      },
      
      fontSize: typography.fontSize,
      fontWeight: typography.fontWeight,

      container: {
        center: true,
        padding: {
          DEFAULT: '1.25rem',
          sm: '2.50rem',
          md: '3.50rem',
          lg: '5.25rem',
          xl: '6.25rem',
        },
      },
    },
  },
  plugins: [],
}