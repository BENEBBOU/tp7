import React from 'react';
import { View, Text, ScrollView, StyleSheet } from 'react-native';
import { commonStyles, colors } from '../styles/commonStyles';

// Données d'exemple d'historique
const workoutHistory = [
    {
        id: 1,
        date: '2024-01-15',
        exercise: 'Squats',
        sets: 3,
        reps: 12,
        weight: '60kg',
        duration: '15 min'
    },
    {
        id: 2,
        date: '2024-01-14',
        exercise: 'Pompes',
        sets: 3,
        reps: 15,
        weight: 'Poids du corps',
        duration: '10 min'
    },
    {
        id: 3,
        date: '2024-01-13',
        exercise: 'Soulevé de terre',
        sets: 4,
        reps: 8,
        weight: '80kg',
        duration: '20 min'
    },
    {
        id: 4,
        date: '2024-01-12',
        exercise: 'Planche',
        sets: 3,
        reps: '30s',
        weight: 'Poids du corps',
        duration: '8 min'
    },
    {
        id: 5,
        date: '2024-01-11',
        exercise: 'Rowing',
        sets: 3,
        reps: 10,
        weight: '50kg',
        duration: '12 min'
    },
];

export default function HistoryScreen() {
    return (
        <View style={commonStyles.container}>
            <View style={styles.header}>
                <Text style={commonStyles.title}>Historique</Text>
                <Text style={commonStyles.textLight}>
                    {workoutHistory.length} entraînements enregistrés
                </Text>
            </View>

            <ScrollView>
                {workoutHistory.map((workout) => (
                    <View key={workout.id} style={commonStyles.card}>
                        <View style={styles.cardHeader}>
                            <Text style={styles.exerciseName}>{workout.exercise}</Text>
                            <Text style={commonStyles.textLight}>{workout.date}</Text>
                        </View>

                        <View style={styles.statsContainer}>
                            <View style={styles.statItem}>
                                <Text style={styles.statValue}>{workout.sets}</Text>
                                <Text style={commonStyles.textLight}>Séries</Text>
                            </View>

                            <View style={styles.statItem}>
                                <Text style={styles.statValue}>{workout.reps}</Text>
                                <Text style={commonStyles.textLight}>Reps</Text>
                            </View>

                            <View style={styles.statItem}>
                                <Text style={styles.statValue}>{workout.weight}</Text>
                                <Text style={commonStyles.textLight}>Poids</Text>
                            </View>

                            <View style={styles.statItem}>
                                <Text style={styles.statValue}>{workout.duration}</Text>
                                <Text style={commonStyles.textLight}>Durée</Text>
                            </View>
                        </View>
                    </View>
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
        alignItems: 'center',
    },
    cardHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 16,
    },
    exerciseName: {
        fontSize: 18,
        fontWeight: '600',
        color: colors.text,
    },
    statsContainer: {
        flexDirection: 'row',
        justifyContent: 'space-around',
        paddingTop: 12,
        borderTopWidth: 1,
        borderTopColor: colors.border,
    },
    statItem: {
        alignItems: 'center',
    },
    statValue: {
        fontSize: 20,
        fontWeight: 'bold',
        color: colors.primary,
        marginBottom: 4,
    },
});
