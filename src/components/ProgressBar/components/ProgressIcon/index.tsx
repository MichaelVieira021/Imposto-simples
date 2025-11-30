import { View } from "react-native";
import styles from "./styles";

interface IProps {
    actived: boolean;
}

const ProgressIcon: React.FC<IProps> = ({ actived = false }) => {
    return (
        <View style={[styles.container, actived && styles.containerActived]} />
    );
};

export default ProgressIcon;
