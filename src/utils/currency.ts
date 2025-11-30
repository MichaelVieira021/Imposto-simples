/**
 * Formata input para máscara de moeda brasileira
 * @returns String formatada (ex: "1.234,56")
 */
export const formatCurrencyInput = (value: string): string => {
    const numbers = value.replace(/\D/g, "");
    const amount = parseInt(numbers, 10) / 100;

    return formatCurrencyDisplay(amount ?? 0);
};

/**
 * Formata número para exibição como moeda
 * @returns String formatada (ex: "1.234,56")
 */
export const formatCurrencyDisplay = (value: number): string => {
    return value.toLocaleString("pt-BR", {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
    });
};

/**
 * Converte string formatada para número
 * @param value - String no formato brasileiro (ex: "1.234,56")
 * @returns Número (ex: 1234.56)
 */
export const parseCurrencyToNumber = (value: string): number => {
    return parseFloat(value.replace(/\./g, "").replace(",", ".")) || 0;
};
