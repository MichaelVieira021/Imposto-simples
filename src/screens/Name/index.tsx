import { ScrollView, View } from "react-native";
import styles from "./styles";
import Title from "../../components/Title";
import Button from "../../components/Button";
import ProgressBar from "../../components/ProgressBar";
import FormInput from "../../components/FormInput";
import Header from "../../components/Header";
import { useNavigation } from "@react-navigation/native";
import Route from "../../routes/enum";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useRegistrationContext } from "../../hooks/useAppContext";
import Page from "../../components/Page";

type inputType = {
    name: string;
};

const nameSchema = z.object({
    name: z.string().nonempty("Nome obrigatorio").min(2, "Minimo 2 caracteres"),
});

const Name = () => {
    const navigation = useNavigation();
    const { onChangeDataUserForRegistration } = useRegistrationContext();

    const {
        control,
        handleSubmit,
        formState: { errors },
        clearErrors,
    } = useForm<inputType>({
        resolver: zodResolver(nameSchema),
        defaultValues: {
            name: "",
        },
        reValidateMode: "onSubmit",
    });

    const handlerNavigation = async (data: inputType) => {
        onChangeDataUserForRegistration({ name: data.name });
        navigation.navigate(Route.Email, { flow: "Register" });
    };

    return (
        <Page>
            <Header />
            <ScrollView contentContainerStyle={styles.container} bounces>
                <View style={styles.containerBody}>
                    <Title />
                    <Controller
                        control={control}
                        name="name"
                        render={({ field: { onChange } }) => (
                            <FormInput
                                title="Nome"
                                placeholder="Digite seu nome"
                                keyboardType="default"
                                onChangeText={text => {
                                    onChange(text);
                                    if (errors.name) {
                                        clearErrors("name");
                                    }
                                }}
                                errorMessage={errors.name?.message}
                            />
                        )}
                    />
                </View>
                <View style={styles.containerNext}>
                    <ProgressBar total={3} actual={1} />
                    <Button
                        label="Continuar"
                        onPress={handleSubmit(handlerNavigation)}
                    />
                </View>
            </ScrollView>
        </Page>
    );
};

export default Name;
