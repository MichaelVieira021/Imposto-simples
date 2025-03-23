import { Text, TextInput, TextInputProps, View } from "react-native";
import styles from "./styles";
import { FC } from "react";
import Colors from "../../styles/colors";

type IType = 'email' | 'password' 

interface IFormInputProps extends TextInputProps{
    title: string;
    type: IType;
}

const FormInput: FC<IFormInputProps> = ({title, type, ...textInputProps}) => {
    return (
        <View style={styles.container}>
            <Text style={styles.title}>{title}</Text>
            <TextInput
                style={styles.input}
                {...textInputProps}
                placeholderTextColor={Colors.blackT50}
            />
        </View>
    );
}

export default FormInput;