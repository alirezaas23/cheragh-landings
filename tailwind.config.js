/** @type {import('tailwindcss').Config} */
export default {
	prefix: "tw-",
	content: ["./src/**/*.{js,jsx,ts,tsx}"],
	theme: {
		extend: {
			colors: {
				border: "#e5e7eb",
				input: "#f3f4f6",
				ring: "#3b82f6",

				background: "#ffffff",
				foreground: "#111827",

				primary: {
					DEFAULT: "rgb(15, 23, 42)",
					foreground: "#ffffff",
				},

				secondary: {
					DEFAULT: "#f1f5f9",
					foreground: "#0f172a",
				},

				destructive: {
					DEFAULT: "#dc2626",
					foreground: "#ffffff",
				},

				muted: {
					DEFAULT: "rgb(241, 245, 249)",
					foreground: "#6b7280",
				},

				accent: {
					DEFAULT: "#f3f4f6",
					foreground: "#111827",
				},

				popover: {
					DEFAULT: "#ffffff",
					foreground: "#111827",
				},

				card: {
					DEFAULT: "#ffffff",
					foreground: "#111827",
				},

				success: {
					DEFAULT: "#16a34a",
					foreground: "#ffffff",
				},

				buy: {
					DEFAULT: "#22c55e",
					foreground: "#ffffff",
					border: "#16a34a",
				},

				sell: {
					DEFAULT: "#ef4444",
					foreground: "#ffffff",
					border: "#dc2626",
				},

				sidebar: {
					DEFAULT: "#f8fafc",
					foreground: "#0f172a",
					primary: "#2563eb",
					"primary-foreground": "#ffffff",
					accent: "#e2e8f0",
					"accent-foreground": "#0f172a",
					border: "#e5e7eb",
					ring: "#3b82f6",
				},
			},

			borderRadius: {
				lg: "12px",
				md: "10px",
				sm: "8px",
			},

			keyframes: {
				"accordion-down": {
					from: { height: "0" },
					to: { height: "var(--radix-accordion-content-height)" },
				},
				"accordion-up": {
					from: { height: "var(--radix-accordion-content-height)" },
					to: { height: "0" },
				},
			},

			animation: {
				"accordion-down": "accordion-down 0.2s ease-out",
				"accordion-up": "accordion-up 0.2s ease-out",
			},
		},
	},
	plugins: [],
};
