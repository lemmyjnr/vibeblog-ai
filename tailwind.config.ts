import type { Config } from "tailwindcss";

/**
 * VibeBlog AI — Design System
 *
 * Signature idea: the product turns raw video into an analyzed, structured
 * "signal" (a waveform). The waveform + a three-stop AI gradient (indigo →
 * violet → cyan) is the one recurring visual motif — used in the hero,
 * loading states, and as an accent under headings. Everything else stays
 * quiet: near-black / near-white surfaces, restrained glass panels, one
 * accent used deliberately rather than gradients on every element.
 */
const config: Config = {
  darkMode: "class",
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        canvas: {
          DEFAULT: "hsl(var(--canvas))",
          subtle: "hsl(var(--canvas-subtle))",
        },
        surface: {
          DEFAULT: "hsl(var(--surface))",
          raised: "hsl(var(--surface-raised))",
          glass: "hsl(var(--surface-glass))",
        },
        border: "hsl(var(--border))",
        ink: {
          DEFAULT: "hsl(var(--ink))",
          muted: "hsl(var(--ink-muted))",
          faint: "hsl(var(--ink-faint))",
        },
        accent: {
          indigo: "#6366F1",
          violet: "#A855F7",
          cyan: "#22D3EE",
        },
        signal: "hsl(var(--signal))",
        danger: "#F43F5E",
        success: "#10B981",
        warning: "#F59E0B",
      },
      fontFamily: {
        display: ["var(--font-display)", "ui-sans-serif", "system-ui"],
        body: ["var(--font-body)", "ui-sans-serif", "system-ui"],
        mono: ["var(--font-mono)", "ui-monospace", "SFMono-Regular"],
      },
      backgroundImage: {
        "signal-gradient": "linear-gradient(90deg, #6366F1 0%, #A855F7 55%, #22D3EE 100%)",
        "signal-radial": "radial-gradient(circle at 30% 20%, rgba(99,102,241,0.25), transparent 60%)",
      },
      borderRadius: {
        xl: "1rem",
        "2xl": "1.25rem",
        "3xl": "1.75rem",
      },
      boxShadow: {
        glass: "0 1px 1px rgba(255,255,255,0.06) inset, 0 8px 30px rgba(0,0,0,0.25)",
        glow: "0 0 0 1px rgba(99,102,241,0.3), 0 0 40px rgba(99,102,241,0.15)",
      },
      keyframes: {
        waveform: {
          "0%, 100%": { transform: "scaleY(0.3)" },
          "50%": { transform: "scaleY(1)" },
        },
        "fade-up": {
          from: { opacity: "0", transform: "translateY(8px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
        shimmer: {
          from: { backgroundPosition: "0% 0%" },
          to: { backgroundPosition: "200% 0%" },
        },
      },
      animation: {
        waveform: "waveform 1.2s ease-in-out infinite",
        "fade-up": "fade-up 0.5s ease-out both",
        shimmer: "shimmer 2.5s linear infinite",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
};

export default config;
