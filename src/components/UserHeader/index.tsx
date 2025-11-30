import { View, Text, TouchableOpacity } from "react-native";
import styles from "./styles";
import { useAuthContext } from "../../hooks/useAppContext";
import { LogOut } from "lucide-react-native";
import Colors from "../../styles/colors";

const UserHeader = () => {
    const { user, logouth } = useAuthContext();

    const getInitials = () => {
        const names = user?.name?.trim().split(" ") ?? [];
        if (names.length === 1) {
            return names[0].charAt(0).toUpperCase();
        }
        return (
            names[0].charAt(0) + names[names.length - 1].charAt(0)
        ).toUpperCase();
    };

    return (
        <View style={styles.container}>
            <View style={styles.avatarContainer}>
                <Text style={styles.avatarText}>{getInitials()}</Text>
            </View>
            <View style={styles.infoContainer}>
                <Text style={styles.name} numberOfLines={1}>
                    {user.name || "Usuário"}
                </Text>
                {user.email && (
                    <Text style={styles.email} numberOfLines={1}>
                        {user.email}
                    </Text>
                )}
            </View>
            {logouth && (
                <TouchableOpacity
                    style={styles.logoutButton}
                    onPress={logouth}
                    hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}>
                    <LogOut width={24} height={24} color={Colors.lightGray} />
                </TouchableOpacity>
            )}
        </View>
    );
};

export default UserHeader;
