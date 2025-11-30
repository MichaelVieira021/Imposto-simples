import {
    collection,
    getDocs,
    getFirestore,
    orderBy,
    query,
} from "@react-native-firebase/firestore";

export interface FaixaINSS {
    faixa: number;
    min: number;
    max: number;
    aliquota: number;
    deducao: number;
}

export interface FaixasINSSResponse {
    faixas: FaixaINSS[];
    teto: number;
}

export const getFaixasINSS = async (): Promise<FaixasINSSResponse> => {
    const faixasQuery = query(
        collection(getFirestore(), "faixas_inss"),
        orderBy("faixa", "asc"),
    );

    const snapshot = await getDocs(faixasQuery);

    const faixas = snapshot.docs.map(doc => {
        const data = doc.data();
        return {
            faixa: data.faixa,
            min: data.min,
            max: data.max,
            aliquota: data.aliquota,
            deducao: data.deducao,
        };
    });

    const teto = faixas.length > 0 ? faixas[faixas.length - 1].max : 0;

    return { faixas, teto };
};
