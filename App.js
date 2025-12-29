import {StatusBar} from 'expo-status-bar';
import {StyleSheet, ImageBackground} from 'react-native';
import StartGameScreen from "./screens/StartGameScreen";
import GameScreen from "./screens/GameScreen";
import {LinearGradient} from "expo-linear-gradient";
import {useEffect, useState} from 'react'
import {SafeAreaProvider, SafeAreaView} from "react-native-safe-area-context";
import Colors from "./constants/colors";
import GameOverScreen from "./screens/GameOverScreen";
import {useFonts} from 'expo-font'
import * as SplashScreen from "expo-splash-screen/build/index";

SplashScreen.preventAutoHideAsync();

export default function App() {
    const [userNumber, setUserNumber] = useState(null);
    const [gameIsOver, setGameIsOver] = useState(true);
    const [guessRounds, setGuessRounds] = useState(0);

    const [fontsLoaded] = useFonts({
        'open-sans': require('./assets/fonts/OpenSans-Regular.ttf'),
        'open-sans-bold': require('./assets/fonts/OpenSans-Bold.ttf')
    })
    useEffect(() => {
        if (fontsLoaded) {
            console.log('ucitao sam fontove');
            SplashScreen.hideAsync();
        }
    }, [fontsLoaded]);
    if (!fontsLoaded) {
        return null;
    }


    function pickedNumberHandler(pickedNumber) {
        setUserNumber(pickedNumber);
        setGameIsOver(false);
    }

    function startNewGameHandler(){
        setUserNumber(null);
        setGuessRounds(0);
    }
    let screen = <StartGameScreen onPickNumber={pickedNumberHandler}/>;

    function gameOverHandler(numberOfRounds) {
        setGameIsOver(true)
        setGuessRounds(numberOfRounds)
    }

    if (userNumber) {
        screen = <GameScreen userNumber={userNumber} onGameOver={gameOverHandler}/>
    }

    if (userNumber && gameIsOver) {
        screen = <GameOverScreen userNumber={userNumber} roundsNumber={guessRounds} onStartNewGame={startNewGameHandler}/>
    }


    return (
        <>
        <StatusBar style="light"></StatusBar>
        <SafeAreaProvider>
            <LinearGradient colors={[Colors.primary700, Colors.accent500]} style={styles.rootScreen}>
                <ImageBackground source={require('./assets/images/background.png')}
                                 resizeMode="cover"
                                 style={styles.rootScreen}
                                 imageStyle={styles.backgroundImage}>
                    <SafeAreaView style={styles.rootScreen}>
                        {screen}
                    </SafeAreaView>
                </ImageBackground>
            </LinearGradient>
        </SafeAreaProvider>
        </>
    );
}

const styles = StyleSheet.create({
    rootScreen: {
        flex: 1,
    },
    backgroundImage: {
        opacity: 0.15
    }
});
