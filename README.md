# TP7 - Navigation et Écrans React Native

Application React Native avec Expo démontrant les concepts de navigation avancée.

## 🚀 Fonctionnalités

- **Drawer Navigator** : Menu latéral avec navigation entre écrans principaux
- **Passage de paramètres** : Transfert de données entre écrans
- **Navigation conditionnelle** : Authentification avec écrans distincts

## 📱 Screenshots

L'application inclut :
- Écrans d'authentification (Login/Register)
- Dashboard avec liste d'exercices
- Écran de détails avec paramètres
- Historique des entraînements
- Paramètres et déconnexion

## 🛠️ Installation

### Prérequis
- Node.js (https://nodejs.org/)
- Expo Go app sur smartphone

### Installation des dépendances
```bash
npm install
```

### Lancement
```bash
npm start
```

Scannez le QR code avec l'application Expo Go.

## 📚 Technologies

- React Native 0.76.5
- Expo ~52.0.0
- React Navigation (Drawer & Stack)
- React Context API pour l'authentification

## 📂 Structure

```
tp7/
├── App.js                      # Navigation principale
├── AuthContext.js             # Gestion de l'authentification
├── screens/                   # Composants d'écrans
├── styles/                    # Styles communs
└── package.json              # Dépendances
```

## ✨ Concepts démontrés

- ✅ Drawer Navigator avec options personnalisées
- ✅ Stack Navigator imbriqué
- ✅ Passage de paramètres entre écrans
- ✅ Navigation conditionnelle basée sur l'état
- ✅ React Context pour l'état global

## 📖 Guide

Pour tester l'application :
1. Lancez avec `npm start`
2. Connectez-vous avec n'importe quel email/password
3. Explorez le Drawer Navigator (glissez de gauche à droite)
4. Cliquez sur un exercice pour voir le passage de paramètres
5. Déconnectez-vous depuis les Paramètres

## 👨‍💻 Auteur

Projet réalisé dans le cadre du TP Navigation et Écrans - React Native

## 📄 Licence

MIT
