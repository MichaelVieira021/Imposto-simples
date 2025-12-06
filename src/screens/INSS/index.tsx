import {
    ScrollView,
    Text,
    TextInput,
    View,
    TouchableOpacity,
} from "react-native";
import { useNavigation } from "@react-navigation/native";
import { ArrowLeft } from "lucide-react-native";
import styles from "./styles";
import { useState, useCallback, useEffect } from "react";
import AliquotaBar from "./components/AliquotaBar";
import {
    formatCurrencyInput,
    formatCurrencyDisplay,
    parseCurrencyToNumber,
} from "../../utils/currency";
import { FaixaINSS, getFaixasINSS } from "../../services/inssService";
import LoadingIcon from "../../components/LoadingIcon";
import { LoadingColor, LoadingSize } from "../../components/LoadingIcon/enum";
import Page from "../../components/Page";
import Colors from "../../styles/colors";

const INSS = () => {
    const navigation = useNavigation();
    const [faixas, setFaixas] = useState<FaixaINSS[]>([]);
    const [tetoINSS, setTetoINSS] = useState(0);
    const [isLoading, setIsLoading] = useState(true);
    const [salarioBruto, setSalarioBruto] = useState("0,00");
    const [contribuicao, setContribuicao] = useState(0);

    const handleSalarioChange = (value: string) => {
        const formatted = formatCurrencyInput(value);
        setSalarioBruto(formatted);

        const numericValue = parseCurrencyToNumber(formatted);
        if (numericValue > 0) {
            calcularINSS(numericValue);
        } else {
            setContribuicao(0);
        }
    };

    const calcularINSS = useCallback(
        (salario: number) => {
            if (faixas.length === 0) {
                return;
            }

            const salarioLimitado = Math.min(salario, tetoINSS);
            let contribuicaoTotal = 0;
            let salarioAnterior = 0;

            for (const faixa of faixas) {
                if (salarioLimitado > faixa.min) {
                    const baseCalculo =
                        Math.min(salarioLimitado, faixa.max) - salarioAnterior;
                    if (baseCalculo > 0) {
                        contribuicaoTotal +=
                            baseCalculo * (faixa.aliquota / 100);
                    }
                    salarioAnterior = faixa.max;
                }
            }

            setContribuicao(contribuicaoTotal);
        },
        [faixas, tetoINSS],
    );

    useEffect(() => {
        const loadFaixas = async () => {
            setIsLoading(true);
            try {
                const { faixas: faixasData, teto } = await getFaixasINSS();
                setFaixas(faixasData);
                setTetoINSS(teto);
            } catch (error) {
                console.error("Erro ao carregar faixas:", error);
            } finally {
                setIsLoading(false);
            }
        };

        loadFaixas();
    }, []);

    return (
        <Page
            backgroundColor={Colors.green}
            statusBarStyle="light-content"
            edges={["top"]}>
            {isLoading ? (
                <View style={styles.loadingContainer}>
                    <LoadingIcon
                        color={LoadingColor.GREEN}
                        size={LoadingSize.LARGE}
                    />
                </View>
            ) : (
                <View style={styles.screenContainer}>
                    <ScrollView
                        contentContainerStyle={styles.container}
                        bounces={false}
                        keyboardShouldPersistTaps="handled">
                        <View style={styles.header}>
                            <TouchableOpacity
                                style={styles.backButton}
                                onPress={() => navigation.goBack()}
                                hitSlop={{
                                    top: 10,
                                    bottom: 10,
                                    left: 10,
                                    right: 10,
                                }}>
                                <ArrowLeft size={24} color={Colors.white} />
                            </TouchableOpacity>

                            <Text style={styles.title}>
                                Calculadora de INSS
                            </Text>
                            <Text style={styles.subtitle}>
                                Calcule sua contribuição previdenciária com base
                                no salário bruto
                            </Text>

                            <View style={styles.inputContainer}>
                                <Text style={styles.inputLabel}>
                                    Salário bruto
                                </Text>
                                <View style={styles.inputWrapper}>
                                    <Text style={styles.currencyPrefix}>
                                        R$
                                    </Text>
                                    <TextInput
                                        style={styles.input}
                                        keyboardType="numeric"
                                        value={salarioBruto}
                                        onChangeText={handleSalarioChange}
                                    />
                                </View>
                            </View>
                        </View>

                        <View style={styles.content}>
                            <AliquotaBar
                                salarioBruto={parseCurrencyToNumber(
                                    salarioBruto,
                                )}
                                faixas={faixas}
                                teto={tetoINSS}
                            />

                            <View style={styles.resultContainer}>
                                <Text style={styles.resultTitle}>
                                    Resultado
                                </Text>
                                <Text style={styles.resultDescription}>
                                    A contribuição ao INSS será de:
                                </Text>
                                <View style={styles.resultValueContainer}>
                                    <Text style={styles.resultCurrency}>
                                        R$
                                    </Text>
                                    <Text style={styles.resultValue}>
                                        {formatCurrencyDisplay(contribuicao)}
                                    </Text>
                                </View>
                            </View>
                        </View>
                    </ScrollView>
                </View>
            )}
        </Page>
    );
};

export default INSS;
