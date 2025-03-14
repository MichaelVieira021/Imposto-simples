import { Text, TextInput, View } from "react-native";
import styles from "./styles";
import { FC } from "react";

type IType = 'email' | 'password' 

interface IFormInputProps {
    title: string;
    type: IType;
}

const FormInput: FC<IFormInputProps> = ({title, type}) => {
    return (
        <View style={styles.container}>
            <Text style={styles.title}>{title}</Text>
            <TextInput
            style={styles.input}
            />
        </View>
    );
}

export default FormInput;