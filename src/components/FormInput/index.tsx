import {
    Text,
    TextInput,
    TextInputProps,
    TouchableOpacity,
    View,
} from "react-native";
import styles from "./styles";
import { FC, useState } from "react";
import Colors from "../../styles/colors";
import Yey_lock from "../../assets/icons/eye-lock2.svg";
import Yey_See from "../../assets/icons/eye-lock.svg";

interface IFormInputProps extends TextInputProps {
    title: string;
    secure?: boolean;
    errorMessage?: string;
}

const FormInput: FC<IFormInputProps> = ({
    title,
    secure,
    errorMessage,
    ...textInputProps
}) => {
    const [seePass, setSeePass] = useState<boolean>(!!secure);
    return (
        <View style={styles.container}>
            <Text style={styles.title}>{title}</Text>
            <View style={styles.containerInput}>
                <TextInput
                    autoCorrect={false}
                    autoCapitalize="none"
                    cursorColor={Colors.green}
                    selectionHandleColor={Colors.green}
                    secureTextEntry={secure && seePass}
                    placeholderTextColor={Colors.blackT30}
                    style={[
                        styles.input,
                        errorMessage && { borderColor: Colors.red },
                    ]}
                    {...textInputProps}
                />
                {secure &&
                    (!seePass ? (
                        <TouchableOpacity
                            onPress={() => setSeePass(prev => !prev)}
                            style={styles.viewPass}>
                            <Yey_lock height={25} width={25} />
                        </TouchableOpacity>
                    ) : (
                        <TouchableOpacity
                            onPress={() => setSeePass(prev => !prev)}
                            style={styles.viewPass}>
                            <Yey_See height={25} width={25} />
                        </TouchableOpacity>
                    ))}
            </View>
            <Text style={styles.errorMessage}>{errorMessage}</Text>
        </View>
    );
};

export default FormInput;
