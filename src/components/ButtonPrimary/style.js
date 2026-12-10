import { StyleSheet } from "react-native"
import { colors } from "../../themes/colors"
import { fonts } from "../../themes/fonts"

export const styles = StyleSheet.create({
    btnPrimary: {
        backgroundColor: colors.colorYellow,
        paddingVertical: 14,
        width: "100%",
        maxWidth: 380,
        borderRadius: 5,
        alignItems: "center",
        justifyContent: "center",
    },
    txtBtnPrimary: {
        textAlign: "center",
        fontSize: 22,
        fontFamily: fonts.fontBodySemiBold,
        color: colors.colorWhite,
    },
})
