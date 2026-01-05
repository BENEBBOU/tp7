import React from 'react';
import { View, Text, ScrollView, StyleSheet } from 'react-native';
import { commonStyles, colors, difficultyColors } from '../styles/commonStyles';

export default function ExerciseDetailsScreen({ route }) {
    // Récupération des paramètres passés depuis le Dashboard
    // Gestion des paramètres manquants avec valeurs par défaut
    const {
        exerciseId = 0,
        exerciseName = 'Exercice inconnu',
        difficulty = 'débutant',
        category = 'Non spécifié',
        sets = 0,
        reps = 0
    } = route.params ?? {};

    return (
        <ScrollView style={commonStyles.container}>
            <View style={styles.header}>
                <Text style={styles.exerciseName}>{exerciseName}</Text>
                <View style={[styles.badge, { backgroundColor: difficultyColors[difficulty] }]}>
                    <Text style={commonStyles.badgeText}>{difficulty.toUpperCase()}</Text>
                </View>
            </View>

            <View style={commonStyles.card}>
                <Text style={commonStyles.subtitle}>Informations</Text>
                <View style={styles.infoRow}>
                    <Text style={styles.infoLabel}>ID :</Text>
                    <Text style={commonStyles.text}>#{exerciseId}</Text>
                </View>
                <View style={styles.infoRow}>
                    <Text style={styles.infoLabel}>Catégorie :</Text>
                    <Text style={commonStyles.text}>{category}</Text>
                </View>
                <View style={styles.infoRow}>
                    <Text style={styles.infoLabel}>Séries :</Text>
                    <Text style={commonStyles.text}>{sets}</Text>
                </View>
                <View style={styles.infoRow}>
                    <Text style={styles.infoLabel}>Répétitions :</Text>
                    <Text style={commonStyles.text}>{reps}</Text>
                </View>
            </View>

            <View style={commonStyles.card}>
                <Text style={commonStyles.subtitle}>Description</Text>
                <Text style={commonStyles.text}>
                    Cet exercice de {category.toLowerCase()} est classé comme {difficulty}.
                    Il est recommandé d'effectuer {sets} séries de {reps} répétitions.
                </Text>
            </View>

            <View style={commonStyles.card}>
                <Text style={commonStyles.subtitle}>Conseils</Text>
                <Text style={commonStyles.text}>
                    • Échauffez-vous toujours avant de commencer
                </Text>
                <Text style={commonStyles.text}>
                    • Maintenez une bonne posture tout au long du mouvement
                </Text>
                <Text style={commonStyles.text}>
                    • Respirez correctement pendant l'exercice
                </Text>
                <Text style={commonStyles.text}>
                    • Augmentez progressivement l'intensité
                </Text>
            </View>

            <View style={styles.debugSection}>
                <Text style={styles.debugTitle}>📋 Paramètres reçus :</Text>
                <Text style={commonStyles.textLight}>
                    {JSON.stringify(route.params, null, 2)}
                </Text>
            </View>
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    header: {
        padding: 20,
        backgroundColor: colors.card,
        borderBottomWidth: 1,
        borderBottomColor: colors.border,
    },
    exerciseName: {
        fontSize: 28,
        fontWeight: 'bold',
        color: colors.text,
        marginBottom: 12,
    },
    badge: {
        paddingHorizontal: 16,
        paddingVertical: 8,
        borderRadius: 20,
        alignSelf: 'flex-start',
    },
    infoRow: {
        flexDirection: 'row',
        marginBottom: 12,
    },
    infoLabel: {
        fontSize: 16,
        fontWeight: '600',
        color: colors.text,
        width: 120,
    },
    debugSection: {
        backgroundColor: colors.card,
        borderRadius: 12,
        padding: 16,
        margin: 16,
        borderWidth: 1,
        borderColor: colors.primary,
        borderStyle: 'dashed',
    },
    debugTitle: {
        fontSize: 16,
        fontWeight: 'bold',
        color: colors.primary,
        marginBottom: 8,
    },
});
