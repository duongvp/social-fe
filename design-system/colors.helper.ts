import { semanticColors } from "./colors.semantic";

type themeMode = "light" | "dark";

export const getSemanticColors = (mode: themeMode) => {
    return semanticColors[mode]
}