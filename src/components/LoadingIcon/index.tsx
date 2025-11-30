import React from "react";
import { StyleSheet } from "react-native";

import LottieView from "lottie-react-native";
import { LoadingColor, LoadingSize } from "./enum";

export interface Props {
    color?: LoadingColor;
    size?: LoadingSize;
}

const styles = StyleSheet.create({
    large: {
        width: 150,
        height: 150,
    },
    small: {
        width: 45,
        height: 45,
    },
});

export const LoadingIconUtil = {
    getSource: (color: LoadingColor, size: LoadingSize) => {
        const sources = {
            [LoadingColor.GREEN]: {
                [LoadingSize.SMALL]: require("../../assets/lottie/loading_green.json"),
                [LoadingSize.LARGE]: require("../../assets/lottie/loading_green.json"),
            },
            [LoadingColor.WHITE]: {
                [LoadingSize.SMALL]: require("../../assets/lottie/loading_white.json"),
                [LoadingSize.LARGE]: require("../../assets/lottie/loading_white.json"),
            },
        };

        return sources[color][size];
    },
    getStyle: (size: LoadingSize) =>
        size === LoadingSize.SMALL ? styles.small : styles.large,
};

const LoadingIcon = ({
    color = LoadingColor.WHITE,
    size = LoadingSize.SMALL,
}: Props) => {
    const source = LoadingIconUtil.getSource(color, size);
    const style = LoadingIconUtil.getStyle(size);
    return <LottieView source={source} loop autoPlay style={style} />;
};

export default LoadingIcon;
