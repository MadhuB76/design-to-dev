export default {
  content: ["./index.html", "./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', "system-ui", "-apple-system", "sans-serif"],
        serif: ['"Instrument Serif"', "Georgia", "serif"],
        mono: ['"JetBrains Mono"', "ui-monospace", "SFMono-Regular", "monospace"],
        hand: ['"Caveat"', "cursive"],
        notes: ['"Architects Daughter"', "cursive"],
        sketch: ['"Cabin Sketch"', "cursive"],
        doodle: ['"Rubik Doodle Shadow"', "cursive"],
      },
      colors: {
        // Exact warm palette from the reference reel & madhuux.vercel.app
        cream: {
          DEFAULT: "#F3EFE6",
          warm: "#EAE3D5",
          card: "#FAF7F0",
        },
        terracotta: {
          DEFAULT: "#E65027",
          soft: "#ED633D",
          deep: "#C83E18",
        },
        espresso: {
          DEFAULT: "#151311",
          deep: "#0E0D0B",
          elevated: "#1E1B18",
          muted: "#686056",
        },
        // Keep clean aliases for existing inner routes (/work, /work/:id, /contact)
        paper: {
          DEFAULT: "#F3EFE6",
          warm: "#EAE3D5",
          card: "#FAF7F0",
        },
        ink: {
          DEFAULT: "#151311",
          muted: "#686056",
          faint: "#988E82",
        },
        charcoal: {
          DEFAULT: "#11100E",
          elevated: "#1B1916",
          border: "#2B2823",
        },
        vermilion: {
          DEFAULT: "#E65027",
          coral: "#ED633D",
          deep: "#C83E18",
        },
        ivory: {
          DEFAULT: "#F3EFE6",
          warm: "#EAE3D5",
          line: "#DFD7C8",
        },
        plum: {
          DEFAULT: "#151311",
          deep: "#0E0D0B",
          muted: "#686056",
        },
        crimson: {
          DEFAULT: "#E65027",
          deep: "#C83E18",
        },
        mint: {
          DEFAULT: "#E65027",
          deep: "#C83E18",
        },
        ochre: "#D6C4A7",
        teal: "#E65027",
      },
      boxShadow: {
        clipping:
          "0 14px 34px -12px rgba(21, 19, 17, 0.14), 0 2px 6px rgba(21, 19, 17, 0.05)",
        "clipping-hover":
          "0 22px 46px -14px rgba(21, 19, 17, 0.22), 0 4px 10px rgba(21, 19, 17, 0.08)",
      },
    },
  },
  plugins: [],
};
