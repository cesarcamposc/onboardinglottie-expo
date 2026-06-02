import { Text, View, StyleSheet } from "react-native";
import Onboarding from 'react-native-onboarding-swiper';
import LottieView from "lottie-react-native";
import { Colors } from "../../constants/Colors";
import { useRouter } from "expo-router";

// 1. Componente reutilizable para no repetir el código(DRY)
const AnimationWrapper = ({source}: {source: any}) => {
    return (     
      <View style={styles.animationContainer}>
        <LottieView 
          source={source}
          autoPlay
          loop
          style={styles.lottie}          
        />
      </View> 
    )  
}

export default function Index() {
  // 2. Usamos el Hook para navegar de Expo Router
  const router = useRouter();

  // 3. Función que se ejecuta al presionar el botón "Siguiente"
  const handleDone = () => {
    // Navegamos a la pantalla 'home' 
    router.push('/home');
  };

  return (
    <View style={styles.container}>
      <Onboarding
        onDone={handleDone}
        onSkip={handleDone}       
        pages={[
          {
            backgroundColor: Colors.onboarding.page1,
            title: 'Bienvenido a tu app',
            subtitle: 'Explora todas las funcionalidades',
            image: <AnimationWrapper source={require('../../assets/animations/Delivery.json')} />,
          },
          {
            backgroundColor: Colors.onboarding.page2,
            title: 'Aprende más',
            subtitle: 'Disfruta del contenido exclusivo',
            image: <AnimationWrapper source={require('../../assets/animations/booking.json')} />,
          },
          {
            backgroundColor: Colors.onboarding.page3,
            title: 'Comienza ahora',
            subtitle: '¡Empieza tu viaje!',
            image: <AnimationWrapper source={require('../../assets/animations/run.json')} />,
          },
        ]}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },

  animationContainer: {
    alignItems: "center",
    justifyContent: "center",
  },

  lottie: {
    width: 300,
    height: 300,
  },
});
