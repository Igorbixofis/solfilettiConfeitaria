import { StyleSheet } from "react-native"
import { colors } from "../../themes/colors"
import { fonts } from "../../themes/fonts"

export const styles = StyleSheet.create({
    navContainer: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-around",
        height: 64,
        paddingHorizontal: 6,
        backgroundColor: "rgba(255, 255, 255, 0.96)",
        shadowColor: colors.colorBrown,
        shadowOffset: { width: 0, height: -4 },
        shadowOpacity: 0.08,
        shadowRadius: 16,
        elevation: 10,
        borderTopWidth: 1,
        borderTopColor: "rgba(45, 25, 11, 0.05)",
    },
    navItem: {
        flex: 1,
        height: 48,
        alignItems: "center",
        justifyContent: "center",
        gap: 3,
        borderRadius: 20,
    },
    navItemActive: {
        backgroundColor: colors.colorOffWhite,
    },
    navLabel: {
        fontFamily: fonts.fontBodyBold,
        fontSize: 10,
        letterSpacing: 0.5,
        color: colors.colorTextSecondary,
    },
})
