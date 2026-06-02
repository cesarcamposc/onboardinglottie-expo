import { Pressable, StyleSheet, Text, View } from 'react-native'
import React from 'react'
import LottieView from 'lottie-react-native'
import { Colors } from '../../constants/Colors'
import { useRouter } from 'expo-router'

export default function home() {

  const router = useRouter();

  const handleReset = () => {
    // Reemplazamos la ruta para volver al onboarding y limpiar el historial
    router.replace('/');
  }

  return (
    <View style={styles.container}>
        {/* 3. Lottie en la pantalla principal */}
        <LottieView 
            source={require('../../assets/animations/FIFA-2026.json')}
            autoPlay
            loop
            style={styles.lottie}
        />
      <Text style={styles.title}>Home Screen</Text>
      <Pressable style={styles.button} onPress={handleReset}>
        <Text style={styles.buttonText}>Reload</Text>
      </Pressable>
    </View>
  )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#ffffffff',
        alignItems: "center",
        justifyContent: "center",
    },
    lottie: {
        width: 300,
        height: 300,
    },
    title: {
        fontSize: 24,
        fontWeight: "bold",
        color: Colors.primary,
        marginBottom: 20,
    },
    button: {
        backgroundColor: Colors.primary,
        paddingHorizontal: 20,
        paddingVertical: 10,
        borderRadius: 20,
        marginTop: 20,
    },
    buttonText: {
        color: Colors.textLight,
        fontSize: 18,
        fontWeight: "bold",
    },
})