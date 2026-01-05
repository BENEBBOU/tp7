import React, { useState, useContext } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, KeyboardAvoidingView, Platform } from 'react-native';
import { AuthContext } from '../AuthContext';
import { commonStyles, colors } from '../styles/commonStyles';

export default function LoginScreen({ navigation }) {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const { login } = useContext(AuthContext);

    const handleLogin = () => {
        if (email && password) {
            login(email, password);
        }
    };

    return (
        <KeyboardAvoidingView
            style={commonStyles.centerContainer}
            behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        >
            <View style={styles.formContainer}>
                <Text style={commonStyles.title}>FitLog</Text>
                <Text style={styles.subtitle}>Connectez-vous à votre compte</Text>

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

                <TouchableOpacity
                    style={commonStyles.button}
                    onPress={handleLogin}
                >
                    <Text style={commonStyles.buttonText}>Se connecter</Text>
                </TouchableOpacity>

                <TouchableOpacity
                    style={commonStyles.buttonOutline}
                    onPress={() => navigation.navigate('Register')}
                >
                    <Text style={commonStyles.buttonOutlineText}>Créer un compte</Text>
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
