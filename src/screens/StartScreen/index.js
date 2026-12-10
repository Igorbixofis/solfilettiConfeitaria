import { Image, View } from "react-native"
import { StatusBar } from "expo-status-bar"
import { useNavigation } from "@react-navigation/native"
import { ButtonPrimary } from "../../components/ButtonPrimary"
import { ButtonOutline } from "../../components/ButtonOutline"
import logoSolFiletti from "../../assets/images/logoSolFiletti.png"
import { colors } from "../../themes/colors"
import { styles } from "./style"

export const StartScreen = () => {
    const navigation = useNavigation()

    return (
        <View style={styles.containerStartScreen}>
            <StatusBar style="light" />

            <View style={styles.logoContainer}>
                <Image source={logoSolFiletti} style={styles.logoImage} resizeMode="contain" />
            </View>

            <View style={styles.buttonsContainer}>
                <ButtonPrimary
                    title="Entrar"
                    onPress={() => navigation.navigate("home")}
                />

                <ButtonOutline
                    title="Cadastrar-se"
                    borderColor={colors.colorGold}
                    textColor={colors.colorWhite}
                    onPress={() => navigation.navigate("home")}
                />

                <ButtonOutline
                    title="Explorar cardápio sem login"
                    borderColor={colors.colorWhite}
                    textColor={colors.colorGold}
                    onPress={() => navigation.navigate("menu")}
                />
            </View>
        </View>
    )
}
