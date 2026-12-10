import { StyleSheet } from "react-native"
import { colors } from "../../themes/colors"

export const styles = StyleSheet.create({
    containerStartScreen: {
        flex: 1,
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: colors.colorBrown,
        paddingHorizontal: 16,
        gap: 44,
    },
    logoContainer: {
        padding: 10,
        alignItems: "center",
        justifyContent: "center",
    },
    logoImage: {
        width: 280,
        height: 280,
    },
    buttonsContainer: {
        width: "100%",
        alignItems: "center",
        gap: 30,
    },
})
