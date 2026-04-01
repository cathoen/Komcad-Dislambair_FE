import typography from '@tailwindcss/typography';
import type { Config } from 'tailwindcss';

export default {
	content: ['./src/**/*.{html,js,svelte,ts}'],

	theme: {
		extend: {
			fontFamily: {
				museo: ["MuseoModerno", "sans-serif"],
				murecho: ["Murecho", "sans-serif"],
				inter: ["Inter", "sans-serif"],
				montserrat: ["Montserrat", "sans-serif"],
				poppins: ["Poppins", "sans-serif"],
				roboto: ["Roboto", "sans-serif"],
				kameron: ["Kameron", "sans-serif"],
			},
			backgroundImage: {
				'login-bg': "url('/src/lib/assets/bg.png')",
				'home-bg': "url('/src/lib/assets/bg1.png')",
				'home-bg-2': "url('/src/lib/assets/bg-2.png')",
			},

			colors: {
				'neutral-baby-blue': '#EAF3F8',
				'background-blue': '#017CA3',
				'primary-blue': '#151D31',
				'secondary-blue': '#00ACEB',
				'accent-orange': '#FF6F3C',
				'accent-aqua-blue': '#00FFFF',
				'bright-white': '#F9FDFD',
				'accent-light-orange': '#FF9E13',
				'tab-nav': '#5B5B5B',
				'sidebar': '#FEFEFE',
				'bluee': '#007AFF',
				'greenn': '#34C759',
				'redd': '#FF3B30',
			}
		}
	},

	plugins: [typography]
} satisfies Config;
