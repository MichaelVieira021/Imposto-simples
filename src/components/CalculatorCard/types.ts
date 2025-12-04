import { LucideIcon } from "lucide-react-native";

interface CalculatorCardProps {
    title: string;
    description: string;
    icon: LucideIcon;
    iconColor?: string;
    onPress: () => void;
}

export type { CalculatorCardProps };
