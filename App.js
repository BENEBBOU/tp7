import 'react-native-gesture-handler';
import React, { useContext } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createDrawerNavigator } from '@react-navigation/drawer';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { StatusBar } from 'expo-status-bar';
import { AuthProvider, AuthContext } from './AuthContext';

// Import des écrans
import LoginScreen from './screens/LoginScreen';
import RegisterScreen from './screens/RegisterScreen';
import DashboardScreen from './screens/DashboardScreen';
import ExerciseDetailsScreen from './screens/ExerciseDetailsScreen';
import HistoryScreen from './screens/HistoryScreen';
import SettingsScreen from './screens/SettingsScreen';

const Drawer = createDrawerNavigator();
const Stack = createNativeStackNavigator();

// Stack Navigator pour les écrans d'authentification
function AuthStack() {
    return (
        <Stack.Navigator
            screenOptions={{
                headerStyle: {
                    backgroundColor: '#6C63FF',
                },
                headerTintColor: '#fff',
                headerTitleStyle: {
                    fontWeight: 'bold',
                },
            }}
        >
            <Stack.Screen
                name="Login"
                component={LoginScreen}
                options={{ title: 'Connexion' }}
            />
            <Stack.Screen
                name="Register"
                component={RegisterScreen}
                options={{ title: 'Inscription' }}
            />
        </Stack.Navigator>
    );
}

// Stack Navigator pour l'écran Dashboard et ses détails
function DashboardStack() {
    return (
        <Stack.Navigator
            screenOptions={{
                headerStyle: {
                    backgroundColor: '#6C63FF',
                },
                headerTintColor: '#fff',
                headerTitleStyle: {
                    fontWeight: 'bold',
                },
            }}
        >
            <Stack.Screen
                name="DashboardHome"
                component={DashboardScreen}
                options={{ headerShown: false }}
            />
            <Stack.Screen
                name="ExerciseDetails"
                component={ExerciseDetailsScreen}
                options={{ title: 'Détails de l\'exercice' }}
            />
        </Stack.Navigator>
    );
}

// Drawer Navigator pour les écrans principaux de l'application
// Démonstration des options du Drawer Navigator
function AppDrawer() {
    return (
        <Drawer.Navigator
            initialRouteName="Dashboard"  // Écran affiché au démarrage
            screenOptions={{
                drawerPosition: 'left',      // Menu à gauche (ou 'right')
                drawerType: 'slide',         // Type: front, back, slide, permanent
                headerStyle: {
                    backgroundColor: '#6C63FF',
                },
                headerTintColor: '#fff',
                headerTitleStyle: {
                    fontWeight: 'bold',
                },
                drawerActiveTintColor: '#6C63FF',
                drawerInactiveTintColor: '#7F8C8D',
                drawerLabelStyle: {
                    fontSize: 16,
                    fontWeight: '500',
                },
            }}
        >
            <Drawer.Screen
                name="Dashboard"
                component={DashboardStack}
                options={{
                    title: 'Tableau de bord',
                    drawerLabel: 'Tableau de bord'
                }}
            />
            <Drawer.Screen
                name="Historique"
                component={HistoryScreen}
                options={{
                    title: 'Historique',
                    drawerLabel: 'Historique'
                }}
            />
            <Drawer.Screen
                name="Paramètres"
                component={SettingsScreen}
                options={{
                    title: 'Paramètres',
                    drawerLabel: 'Paramètres'
                }}
            />
        </Drawer.Navigator>
    );
}

// Composant de navigation principal avec logique conditionnelle
function Navigation() {
    const { isAuthenticated } = useContext(AuthContext);

    return (
        <NavigationContainer>
            {/* 
        NAVIGATION CONDITIONNELLE (Authentification)
        Si l'utilisateur est connecté → afficher AppDrawer (menu latéral)
        Sinon → afficher AuthStack (écrans de connexion/inscription)
      */}
            {isAuthenticated ? <AppDrawer /> : <AuthStack />}
        </NavigationContainer>
    );
}

// Composant App principal
export default function App() {
    return (
        <AuthProvider>
            <StatusBar style="light" />
            <Navigation />
        </AuthProvider>
    );
}
