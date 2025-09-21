// tailwind.config.ts //v4
import type { Config } from "tailwindcss";

export const config: Config = {
    content: [
        "./app/**/*.{ts,tsx,js,jsx}",
        "./pages/**/*.{ts,tsx,js,jsx}",
        "./components/**/*.{ts,tsx,js,jsx}",
    ],
    theme: {
        extend: {},
    },
    plugins: [],
};

// tailwind.config.ts //v3
// export const tailwindConfig: Config = {
//     darkMode: "class", // bật dark mode theo class 'dark'
//     content: [
//         "./app/**/*.{ts,tsx,js,jsx}",
//         "./pages/**/*.{ts,tsx,js,jsx}",
//         "./components/**/*.{ts,tsx,js,jsx}",
//     ],
//     theme: {
//         extend: {
//             colors: {
//                 // Text
//                 "text-primary-light": semanticColors.light.text.primary,
//                 "text-secondary-light": semanticColors.light.text.secondary,
//                 "text-disabled-light": semanticColors.light.text.disabled,
//                 "text-primary-dark": semanticColors.dark.text.primary,
//                 "text-secondary-dark": semanticColors.dark.text.secondary,
//                 "text-disabled-dark": semanticColors.dark.text.disabled,

//                 // Background
//                 "bg-app-light": semanticColors.light.background.app,
//                 "bg-bars-light": semanticColors.light.background.bars,
//                 "bg-input-light": semanticColors.light.background.input,
//                 "bg-reaction-user-light": semanticColors.light.background.reactionUser,
//                 "bg-reaction-you-light": semanticColors.light.background.reactionYou,
//                 "bg-link-light": semanticColors.light.background.link,
//                 "bg-reaction-pressed-light": semanticColors.light.background.reactionPressed,

//                 "bg-app-dark": semanticColors.dark.background.app,
//                 "bg-bars-dark": semanticColors.dark.background.bars,
//                 "bg-input-dark": semanticColors.dark.background.input,
//                 "bg-reaction-user-dark": semanticColors.dark.background.reactionUser,
//                 "bg-reaction-you-dark": semanticColors.dark.background.reactionYou,
//                 "bg-link-dark": semanticColors.dark.background.link,
//                 "bg-reaction-pressed-dark": semanticColors.dark.background.reactionPressed,

//                 // Border
//                 "border-default-light": semanticColors.light.border.default,
//                 "border-top-light": semanticColors.light.border.top,
//                 "border-bottom-light": semanticColors.light.border.bottom,
//                 "border-default-dark": semanticColors.dark.border.default,
//                 "border-top-dark": semanticColors.dark.border.top,
//                 "border-bottom-dark": semanticColors.dark.border.bottom,

//                 // Accent
//                 "accent-primary": semanticColors.light.accent.primary,
//                 "accent-primary-pressed": semanticColors.light.accent.primaryPressed,
//                 "accent-error": semanticColors.light.accent.error,
//                 "accent-info": semanticColors.light.accent.info,
//                 "accent-primary-dark": semanticColors.dark.accent.primary,
//                 "accent-primary-pressed-dark": semanticColors.dark.accent.primaryPressed,
//                 "accent-error-dark": semanticColors.dark.accent.error,
//                 "accent-info-dark": semanticColors.dark.accent.info,

//                 // Statics
//                 black: semanticColors.light.statics.black,
//                 white: semanticColors.light.statics.white,
//                 overlay: semanticColors.light.statics.overlay,

//                 // Specials (tùy dùng)
//                 "highlight-light": semanticColors.light.specials.highlight,
//                 "highlight-dark": semanticColors.dark.specials.highlight,
//                 "overlay-light": semanticColors.light.specials.overlayLight,
//                 "overlay-dark": semanticColors.dark.specials.overlayDark,
//                 "overlay-android-dark": semanticColors.dark.specials.overlayAndroid,
//             },
//         },
//     },
//     plugins: [],
// };

// export default tailwindConfig;
