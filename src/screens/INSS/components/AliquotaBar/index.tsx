import { View, Text } from "react-native";
import styles from "./styles";
import { FC } from "react";
import { FaixaINSS } from "../../../../services/inssService";

interface IAliquotaBarProps {
    salarioBruto: number;
    faixas: FaixaINSS[];
    teto: number;
}

const AliquotaBar: FC<IAliquotaBarProps> = ({ salarioBruto, faixas, teto }) => {
    const salarioLimitado = Math.min(salarioBruto, teto);

    const formatAliquotaLabel = (aliquota: number): string => {
        return `${aliquota.toString().replace(".", ",")}%`;
    };

    const getProgressForFaixa = (index: number): number => {
        const faixa = faixas[index];

        if (salarioLimitado <= 0 || salarioLimitado < faixa.min) {
            return 0;
        }

        if (salarioLimitado >= faixa.max) {
            return 1;
        }

        const rangeSize = faixa.max - faixa.min;
        const progress = (salarioLimitado - faixa.min) / rangeSize;

        return Math.min(Math.max(progress, 0), 1);
    };

    const getCurrentFaixaIndex = (): number => {
        for (let i = 0; i < faixas.length; i++) {
            if (salarioLimitado <= faixas[i].max) {
                return i;
            }
        }
        return faixas.length - 1;
    };

    const currentFaixaIndex = getCurrentFaixaIndex();

    if (faixas.length === 0) {
        return null;
    }

    return (
        <View style={styles.container}>
            <View style={styles.labelsContainer}>
                {faixas.map((faixa, index) => (
                    <Text
                        key={faixa.aliquota}
                        style={[
                            styles.label,
                            index === currentFaixaIndex &&
                                salarioBruto > 0 &&
                                styles.labelActive,
                        ]}>
                        {formatAliquotaLabel(faixa.aliquota)}
                    </Text>
                ))}
            </View>
            <View style={styles.barContainer}>
                {faixas.map((faixa, index) => {
                    const progress = getProgressForFaixa(index);

                    return (
                        <View
                            key={faixa.aliquota}
                            style={[
                                styles.barSegment,
                                index === 0 && styles.barSegmentFirst,
                                index === faixas.length - 1 &&
                                    styles.barSegmentLast,
                            ]}>
                            <View style={styles.barSegmentBackground} />

                            <View
                                style={[
                                    styles.barSegmentProgress,
                                    styles.barSegmentCompleted,
                                    { width: `${progress * 100}%` },
                                ]}
                            />
                        </View>
                    );
                })}
            </View>
            <Text style={styles.aliquotaLabel}>Alíquota</Text>
        </View>
    );
};

export default AliquotaBar;
