import { StyleSheet } from "react-native"
import { colors } from "../../themes/colors"
import { fonts } from "../../themes/fonts"

export const styles = StyleSheet.create({
    btnOutline: {
        borderWidth: 2,
        borderColor: colors.colorGold,
        borderRadius: 5,
        paddingVertical: 14,
        width: "100%",
        maxWidth: 380,
        alignItems: "center",
        justifyContent: "center",
    },
    txtBtnOutline: {
        color: colors.colorWhite,
        fontSize: 22,
        fontFamily: fonts.fontBodySemiBold,
        textAlign: "center",
    },
})
