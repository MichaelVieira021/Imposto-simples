import { TextStyle } from "react-native";
import fonts from "./fonts";

interface FontSizes {
    [key: string]: TextStyle;
}

const fontSizes: FontSizes = {
    size10: {
        fontSize: 10,
        lineHeight: 15,
    },
    size12: {
        fontSize: 12,
        lineHeight: 15,
    },
    size14: {
        fontSize: 14,
        lineHeight: 20,
    },
    size16: {
        fontSize: 16,
        lineHeight: 20,
    },
    size20: {
        fontSize: 20,
        lineHeight: 26,
    },
    size24: {
        fontSize: 24,
        lineHeight: 32,
    },
    size28: {
        fontSize: 28,
        lineHeight: 32,
    },
    size32: {
        fontSize: 32,
        letterSpacing: -1,
        lineHeight: 35,
    },
    size48: {
        fontSize: 48,
        letterSpacing: -2,
        lineHeight: 50,
    },
};

const typescale = {
    font: {
        regular10: {
            ...fontSizes.size10,
            fontFamily: fonts.OUTFIT_REGULAR,
        },
        regular12: {
            ...fontSizes.size12,
            fontFamily: fonts.OUTFIT_REGULAR,
        },
        bold12: {
            ...fontSizes.size12,
            fontFamily: fonts.OUTFIT_BOLD,
        },
        regular14: {
            ...fontSizes.size14,
            fontFamily: fonts.OUTFIT_REGULAR,
        },
        bold14: {
            ...fontSizes.size14,
            fontFamily: fonts.OUTFIT_BOLD,
        },
        regular16: {
            ...fontSizes.size16,
            fontFamily: fonts.OUTFIT_REGULAR,
        },
        bold16: {
            ...fontSizes.size16,
            fontFamily: fonts.OUTFIT_BOLD,
        },
        bold20: {
            ...fontSizes.size20,
            fontFamily: fonts.OUTFIT_BOLD,
        },
        regular20: {
            ...fontSizes.size20,
            fontFamily: fonts.OUTFIT_REGULAR,
        },
        regular24: {
            ...fontSizes.size24,
            fontFamily: fonts.OUTFIT_REGULAR,
        },
        regular28: {
            ...fontSizes.size28,
            fontFamily: fonts.OUTFIT_REGULAR,
        },
        bold24: {
            ...fontSizes.size24,
            fontFamily: fonts.OUTFIT_BOLD,
        },
        regular32: {
            ...fontSizes.size32,
            fontFamily: fonts.OUTFIT_REGULAR,
        },
        bold32: {
            ...fontSizes.size32,
            fontFamily: fonts.OUTFIT_BOLD,
        },
        regular48: {
            ...fontSizes.size48,
            fontFamily: fonts.OUTFIT_REGULAR,
        },
        bold48: {
            ...fontSizes.size48,
            fontFamily: fonts.OUTFIT_BOLD,
        },
    },
};

export default typescale;
