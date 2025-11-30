import { ScrollView, Text, TextInput, View } from "react-native";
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

const Inss = () => {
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
        <View style={styles.screenContainer}>
            {isLoading ? (
                <View style={styles.loadingContainer}>
                    <LoadingIcon
                        color={LoadingColor.GREEN}
                        size={LoadingSize.LARGE}
                    />
                </View>
            ) : (
                <ScrollView
                    contentContainerStyle={styles.container}
                    bounces={false}
                    keyboardShouldPersistTaps="handled">
                    <View style={styles.header}>
                        <Text style={styles.title}>Calculadora de INSS</Text>
                        <Text style={styles.subtitle}>
                            Calcule sua contribuição previdenciária com base no
                            salário bruto
                        </Text>

                        <View style={styles.inputContainer}>
                            <Text style={styles.inputLabel}>Salário bruto</Text>
                            <View style={styles.inputWrapper}>
                                <Text style={styles.currencyPrefix}>R$</Text>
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
                            salarioBruto={parseCurrencyToNumber(salarioBruto)}
                            faixas={faixas}
                            teto={tetoINSS}
                        />

                        <View style={styles.resultContainer}>
                            <Text style={styles.resultTitle}>Resultado</Text>
                            <Text style={styles.resultDescription}>
                                A contribuição ao INSS será de:
                            </Text>
                            <View style={styles.resultValueContainer}>
                                <Text style={styles.resultCurrency}>R$</Text>
                                <Text style={styles.resultValue}>
                                    {formatCurrencyDisplay(contribuicao)}
                                </Text>
                            </View>
                        </View>
                    </View>
                </ScrollView>
            )}
        </View>
    );
};

export default Inss;
