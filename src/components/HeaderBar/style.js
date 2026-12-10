import { StyleSheet } from "react-native"
import { colors } from "../../themes/colors"
import { fonts } from "../../themes/fonts"

export const styles = StyleSheet.create({
    headerContainer: {
        backgroundColor: "rgba(255, 255, 255, 0.92)",
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        paddingHorizontal: 20,
        paddingVertical: 12,
        shadowColor: colors.colorBrown,
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.06,
        shadowRadius: 12,
        elevation: 3,
    },
    brandBlock: {
        flex: 1,
        gap: 4,
    },
    brandText: {
        fontFamily: fonts.fontTitle,
        fontSize: 20,
        color: colors.colorBrown,
    },
    brandTextLarge: {
        fontSize: 24,
    },
    deliveryRow: {
        flexDirection: "row",
        alignItems: "center",
        gap: 5,
    },
    pinSmall: {
        width: 10,
        height: 12,
    },
    deliveryText: {
        fontFamily: fonts.fontBodyBold,
        fontSize: 13,
        color: colors.colorTextSecondary,
        flexShrink: 1,
    },
    chevronSmall: {
        width: 7,
        height: 5,
    },
    actionsRow: {
        flexDirection: "row",
        alignItems: "center",
        gap: 4,
    },
    bagButton: {
        width: 44,
        height: 44,
        borderRadius: 22,
        alignItems: "center",
        justifyContent: "center",
        position: "relative",
    },
    bagIcon: {
        width: 16,
        height: 20,
    },
    bagBadge: {
        position: "absolute",
        top: 6,
        right: 6,
        minWidth: 18,
        height: 18,
        borderRadius: 9,
        backgroundColor: colors.colorAmber,
        alignItems: "center",
        justifyContent: "center",
        paddingHorizontal: 4,
        shadowColor: colors.colorAmberDark,
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.3,
        shadowRadius: 3,
        elevation: 2,
    },
    bagBadgeText: {
        fontFamily: fonts.fontBodyBold,
        fontSize: 10,
        color: colors.colorAmberText,
    },
    profileSlot: {
        width: 36,
        height: 36,
        borderRadius: 18,
    },
})
