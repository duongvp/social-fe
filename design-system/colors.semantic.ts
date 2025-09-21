// colors.semantic.ts
import { primitiveColors } from "./colors.primitive";

export const semanticColors = {
    light: {
        text: {
            primary: primitiveColors.grey950,   // text-high-emphasis
            secondary: primitiveColors.grey500, // text-low-emphasis
            disabled: primitiveColors.grey400,  // disabled
        },
        background: {
            app: primitiveColors.white,         // app-bg
            bars: primitiveColors.grey100,      // bars-bg
            input: primitiveColors.grey100,     // input-bg
            reactionUser: primitiveColors.grey200, // reaction-bg-user
            reactionYou: primitiveColors.blue100,  // reaction-bg-you
            link: primitiveColors.blue50,       // link-bg
            reactionPressed: primitiveColors.blue200, // reaction-pressed-bg
        },
        border: {
            default: primitiveColors.grey200,
            top: primitiveColors.grey100,
            bottom: primitiveColors.grey200,
        },
        accent: {
            primary: primitiveColors.blue500,
            primaryPressed: primitiveColors.blue600,
            error: primitiveColors.red500,
            info: primitiveColors.green500,
        },
        statics: {
            black: primitiveColors.black,
            white: primitiveColors.white,
            overlay: primitiveColors.grey700,
        },
        specials: {
            highlight: primitiveColors.yellow100,
            overlayLight: primitiveColors.grey50,
            overlay: primitiveColors.grey200,
            overlayDark: primitiveColors.grey700,
            overlayAndroid: primitiveColors.grey800,
        },
        effects: {
            iconButtonShadow: primitiveColors.grey300,
            modalShadow: primitiveColors.grey400,
            tabletModalShadow: primitiveColors.grey500,
            backgroundBlur: primitiveColors.grey200,
        },
    },

    dark: {
        text: {
            primary: primitiveColors.grey50,    // text-high-emphasis
            secondary: primitiveColors.grey400, // text-low-emphasis
            disabled: primitiveColors.grey600,  // disabled
        },
        background: {
            app: primitiveColors.grey950,       // app-bg
            bars: primitiveColors.grey900,      // bars-bg
            input: primitiveColors.grey800,     // input-bg
            reactionUser: primitiveColors.grey700,
            reactionYou: primitiveColors.blue900,
            link: primitiveColors.blue950,
            reactionPressed: primitiveColors.blue800,
        },
        border: {
            default: primitiveColors.grey700,
            top: primitiveColors.grey800,
            bottom: primitiveColors.grey700,
        },
        accent: {
            primary: primitiveColors.blue500,
            primaryPressed: primitiveColors.blue600,
            error: primitiveColors.red500,
            info: primitiveColors.green500,
        },
        statics: {
            black: primitiveColors.black,
            white: primitiveColors.white,
            overlay: primitiveColors.grey700,
        },
        specials: {
            highlight: primitiveColors.yellow700,
            overlayLight: primitiveColors.grey600,
            overlay: primitiveColors.grey800,
            overlayDark: primitiveColors.grey900,
            overlayAndroid: primitiveColors.grey950,
        },
        effects: {
            iconButtonShadow: primitiveColors.grey900,
            modalShadow: primitiveColors.grey800,
            tabletModalShadow: primitiveColors.grey900,
            backgroundBlur: primitiveColors.grey800,
        },
    },
};
