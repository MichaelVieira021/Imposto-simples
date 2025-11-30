import { View } from "react-native";
import ProgressIcon from "./components/ProgressIcon";
import styles from "./styles";

interface IProps {
    total: number;
    actual: number;
}

const ProgressBar: React.FC<IProps> = ({ actual, total }) => {
    return (
        <View style={styles.container}>
            {Array.from({ length: total }).map((_, index) => (
                <ProgressIcon key={index} actived={index + 1 === actual} />
            ))}
        </View>
    );
};

export default ProgressBar;
