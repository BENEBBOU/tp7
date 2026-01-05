import React, { useContext } from 'react';
import { View, Text, TouchableOpacity, ScrollView, StyleSheet } from 'react-native';
import { AuthContext } from '../AuthContext';
import { commonStyles, colors, difficultyColors } from '../styles/commonStyles';

// Données d'exemple d'exercices
const exercises = [
    { id: 1, name: 'Squats', difficulty: 'intermédiaire', category: 'Jambes', sets: 3, reps: 12 },
    { id: 2, name: 'Pompes', difficulty: 'débutant', category: 'Haut du corps', sets: 3, reps: 15 },
    { id: 3, name: 'Soulevé de terre', difficulty: 'avancé', category: 'Dos', sets: 4, reps: 8 },
    { id: 4, name: 'Planche', difficulty: 'intermédiaire', category: 'Core', sets: 3, reps: '30s' },
    { id: 5, name: 'Rowing', difficulty: 'intermédiaire', category: 'Dos', sets: 3, reps: 10 },
    { id: 6, name: 'Burpees', difficulty: 'avancé', category: 'Cardio', sets: 3, reps: 10 },
];

export default function DashboardScreen({ navigation }) {
    const { user } = useContext(AuthContext);

    const handleExercisePress = (exercise) => {
        // Passage de paramètres vers l'écran de détails
        navigation.navigate('ExerciseDetails', {
            exerciseId: exercise.id,
            exerciseName: exercise.name,
            difficulty: exercise.difficulty,
            category: exercise.category,
            sets: exercise.sets,
            reps: exercise.reps,
        });
    };

    return (
        <View style={commonStyles.container}>
            <View style={styles.header}>
                <Text style={styles.welcome}>Bonjour, {user?.name || 'Utilisateur'} 👋</Text>
                <Text style={commonStyles.textLight}>Prêt pour votre entraînement ?</Text>
            </View>

            <ScrollView>
                <Text style={styles.sectionTitle}>Exercices populaires</Text>

                {exercises.map((exercise) => (
                    <TouchableOpacity
                        key={exercise.id}
                        style={commonStyles.exerciseCard}
                        onPress={() => handleExercisePress(exercise)}
                    >
                        <View>
                            <Text style={styles.exerciseName}>{exercise.name}</Text>
                            <Text style={commonStyles.textLight}>
                                {exercise.sets} séries × {exercise.reps} reps
                            </Text>
                            <View style={[styles.badge, { backgroundColor: difficultyColors[exercise.difficulty] }]}>
                                <Text style={commonStyles.badgeText}>{exercise.difficulty}</Text>
                            </View>
                        </View>
                        <Text style={styles.arrow}>→</Text>
                    </TouchableOpacity>
                ))}
            </ScrollView>
        </View>
    );
}

const styles = StyleSheet.create({
    header: {
        padding: 20,
        paddingTop: 16,
        backgroundColor: colors.card,
        borderBottomWidth: 1,
        borderBottomColor: colors.border,
    },
    welcome: {
        fontSize: 24,
        fontWeight: 'bold',
        color: colors.text,
        marginBottom: 4,
    },
    sectionTitle: {
        fontSize: 18,
        fontWeight: '600',
        color: colors.text,
        marginTop: 20,
        marginBottom: 12,
        marginHorizontal: 16,
    },
    exerciseName: {
        fontSize: 18,
        fontWeight: '600',
        color: colors.text,
        marginBottom: 4,
    },
    badge: {
        paddingHorizontal: 12,
        paddingVertical: 6,
        borderRadius: 16,
        alignSelf: 'flex-start',
        marginTop: 8,
    },
    arrow: {
        fontSize: 24,
        color: colors.primary,
    },
});
