import React, { useState, useContext } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, KeyboardAvoidingView, Platform } from 'react-native';
import { AuthContext } from '../AuthContext';
import { commonStyles, colors } from '../styles/commonStyles';

export default function RegisterScreen({ navigation }) {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const { register } = useContext(AuthContext);

    const handleRegister = () => {
        if (email && password && password === confirmPassword) {
            register(email, password);
        }
    };

    return (
        <KeyboardAvoidingView
            style={commonStyles.centerContainer}
            behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        >
            <View style={styles.formContainer}>
                <Text style={commonStyles.title}>Créer un compte</Text>
                <Text style={styles.subtitle}>Rejoignez FitLog aujourd'hui</Text>

                <TextInput
                    style={commonStyles.input}
                    placeholder="Email"
                    value={email}
                    onChangeText={setEmail}
                    autoCapitalize="none"
                    keyboardType="email-address"
                />

                <TextInput
                    style={commonStyles.input}
                    placeholder="Mot de passe"
                    value={password}
                    onChangeText={setPassword}
                    secureTextEntry
                />

                <TextInput
                    style={commonStyles.input}
                    placeholder="Confirmer le mot de passe"
                    value={confirmPassword}
                    onChangeText={setConfirmPassword}
                    secureTextEntry
                />

                <TouchableOpacity
                    style={commonStyles.button}
                    onPress={handleRegister}
                >
                    <Text style={commonStyles.buttonText}>S'inscrire</Text>
                </TouchableOpacity>

                <TouchableOpacity
                    style={commonStyles.buttonOutline}
                    onPress={() => navigation.navigate('Login')}
                >
                    <Text style={commonStyles.buttonOutlineText}>Déjà un compte ? Se connecter</Text>
                </TouchableOpacity>
            </View>
        </KeyboardAvoidingView>
    );
}

const styles = StyleSheet.create({
    formContainer: {
        width: '100%',
        maxWidth: 400,
        padding: 20,
    },
    subtitle: {
        fontSize: 16,
        color: colors.textLight,
        textAlign: 'center',
        marginBottom: 32,
    },
});
