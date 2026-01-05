import React, { useContext } from 'react';
import { View, Text, TouchableOpacity, ScrollView, StyleSheet, Switch, Alert } from 'react-native';
import { AuthContext } from '../AuthContext';
import { commonStyles, colors } from '../styles/commonStyles';

export default function SettingsScreen() {
    const { user, logout } = useContext(AuthContext);
    const [notifications, setNotifications] = React.useState(true);
    const [darkMode, setDarkMode] = React.useState(false);

    const handleLogout = () => {
        Alert.alert(
            'Déconnexion',
            'Êtes-vous sûr de vouloir vous déconnecter ?',
            [
                { text: 'Annuler', style: 'cancel' },
                { text: 'Déconnexion', onPress: logout, style: 'destructive' }
            ]
        );
    };

    return (
        <ScrollView style={commonStyles.container}>
            <View style={styles.header}>
                <Text style={commonStyles.title}>Paramètres</Text>
            </View>

            <View style={commonStyles.card}>
                <Text style={commonStyles.subtitle}>Profil</Text>
                <View style={styles.profileInfo}>
                    <Text style={styles.label}>Email :</Text>
                    <Text style={commonStyles.text}>{user?.email || 'Non défini'}</Text>
                </View>
                <View style={styles.profileInfo}>
                    <Text style={styles.label}>Nom :</Text>
                    <Text style={commonStyles.text}>{user?.name || 'Utilisateur'}</Text>
                </View>
            </View>

            <View style={commonStyles.card}>
                <Text style={commonStyles.subtitle}>Préférences</Text>

                <View style={styles.settingRow}>
                    <View>
                        <Text style={commonStyles.text}>Notifications</Text>
                        <Text style={commonStyles.textLight}>
                            Recevoir des rappels d'entraînement
                        </Text>
                    </View>
                    <Switch
                        value={notifications}
                        onValueChange={setNotifications}
                        trackColor={{ false: colors.border, true: colors.primary }}
                        thumbColor="#fff"
                    />
                </View>

                <View style={styles.settingRow}>
                    <View>
                        <Text style={commonStyles.text}>Mode sombre</Text>
                        <Text style={commonStyles.textLight}>
                            Activer le thème sombre
                        </Text>
                    </View>
                    <Switch
                        value={darkMode}
                        onValueChange={setDarkMode}
                        trackColor={{ false: colors.border, true: colors.primary }}
                        thumbColor="#fff"
                    />
                </View>
            </View>

            <View style={commonStyles.card}>
                <Text style={commonStyles.subtitle}>À propos</Text>
                <Text style={commonStyles.text}>Version : 1.0.0</Text>
                <Text style={commonStyles.textLight}>
                    Application de suivi d'entraînement FitLog
                </Text>
            </View>

            <View style={styles.buttonContainer}>
                <TouchableOpacity
                    style={commonStyles.buttonDanger}
                    onPress={handleLogout}
                >
                    <Text style={commonStyles.buttonText}>Déconnexion</Text>
                </TouchableOpacity>
            </View>
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    header: {
        padding: 20,
        paddingTop: 16,
        backgroundColor: colors.card,
        borderBottomWidth: 1,
        borderBottomColor: colors.border,
        alignItems: 'center',
    },
    profileInfo: {
        marginBottom: 12,
    },
    label: {
        fontSize: 14,
        fontWeight: '600',
        color: colors.textLight,
        marginBottom: 4,
    },
    settingRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingVertical: 12,
        borderBottomWidth: 1,
        borderBottomColor: colors.border,
    },
    buttonContainer: {
        padding: 16,
    },
});
