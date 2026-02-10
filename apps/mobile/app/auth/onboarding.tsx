import React, { useState } from 'react';
import { View, StyleSheet, ScrollView } from 'react-native';
import { TextInput, Button, Text, HelperText, SegmentedButtons } from 'react-native-paper';
import { useRouter } from 'expo-router';
import { endpoints } from '../../constants/api';

export default function OnboardingScreen() {
    const [weight, setWeight] = useState('');
    const [height, setHeight] = useState('');
    const [age, setAge] = useState('');
    const [goal, setGoal] = useState('LOSE_WEIGHT');
    const [experience, setExperience] = useState('BEGINNER');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const router = useRouter();

    // Mock User ID - In real app, get from Context/Storage
    // TEMP: We need to pass the user ID or auth token. For now, assuming we stored it or passed it.
    // This is a simplification.

    const submitProfile = async () => {
        setLoading(true);
        setError('');
        try {
            // TODO: Use actual authenticated user ID / Token
            // For now, this requires the user to be logged in and token sent in headers.
            // We will implement a proper api client wrapper later.
            console.log("Submitting profile...");
            router.replace('/(tabs)');
        } catch (err: any) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <ScrollView contentContainerStyle={styles.container}>
            <Text variant="headlineMedium" style={styles.title}>Tell us about you</Text>
            <Text style={styles.subtitle}>This helps the AI design your perfect plan.</Text>

            <TextInput
                label="Weight (kg)"
                value={weight}
                onChangeText={setWeight}
                mode="outlined"
                keyboardType="numeric"
                style={styles.input}
            />

            <TextInput
                label="Height (cm)"
                value={height}
                onChangeText={setHeight}
                mode="outlined"
                keyboardType="numeric"
                style={styles.input}
            />

            <TextInput
                label="Age"
                value={age}
                onChangeText={setAge}
                mode="outlined"
                keyboardType="numeric"
                style={styles.input}
            />

            <Text variant="titleMedium" style={styles.sectionTitle}>Goal</Text>
            <SegmentedButtons
                value={goal}
                onValueChange={setGoal}
                buttons={[
                    { value: 'LOSE_WEIGHT', label: 'Lose Fat' },
                    { value: 'GAIN_MUSCLE', label: 'Gain Muscle' },
                ]}
                style={styles.input}
            />

            <Text variant="titleMedium" style={styles.sectionTitle}>Experience</Text>
            <SegmentedButtons
                value={experience}
                onValueChange={setExperience}
                buttons={[
                    { value: 'BEGINNER', label: 'Beginner' },
                    { value: 'INTERMEDIATE', label: 'Inter.' },
                    { value: 'ADVANCED', label: 'Advanced' },
                ]}
                style={styles.input}
            />

            <Button
                mode="contained"
                onPress={submitProfile}
                loading={loading}
                style={styles.button}
            >
                Create My Plan
            </Button>
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    container: {
        flexGrow: 1,
        padding: 20,
        backgroundColor: '#fff',
        justifyContent: 'center',
    },
    title: {
        textAlign: 'center',
        fontWeight: 'bold',
    },
    subtitle: {
        textAlign: 'center',
        marginBottom: 30,
        color: '#666',
    },
    sectionTitle: {
        marginTop: 10,
        marginBottom: 5,
    },
    input: {
        marginBottom: 15,
    },
    button: {
        marginTop: 20,
        paddingVertical: 5,
    },
});
