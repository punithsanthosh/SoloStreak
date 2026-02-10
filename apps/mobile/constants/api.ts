import { Platform } from 'react-native';

const LOCALHOST = Platform.select({
    ios: 'http://localhost:3000',
    android: 'http://10.0.2.2:3000', // Specialized IP for Android Emulator
    default: 'http://176.20.0.60:3000', // Your LAN IP
});

// TODO: If using physical device, replace with your LAN IP, e.g., http://192.168.1.5:3000
export const API_URL = 'http://176.20.0.60:3000'; // Force LAN IP for now to ensure it works on iPhone

export const endpoints = {
    login: `${API_URL}/auth/login`,
    register: `${API_URL}/auth/register`,
    profile: `${API_URL}/users/profile`, // We might need to create this or use GET /users/:id
    generateWorkout: `${API_URL}/workouts/generate`,
};
