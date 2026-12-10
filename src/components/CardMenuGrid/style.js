import { StyleSheet } from "react-native"
import { colors } from "../../themes/colors"
import { fonts } from "../../themes/fonts"

export const styles = StyleSheet.create({
    card: {
        width: "48%",
        backgroundColor: colors.colorWhite,
        borderRadius: 12,
        padding: 8,
        justifyContent: "space-between",
        shadowColor: colors.colorBrown,
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.06,
        shadowRadius: 8,
        elevation: 2,
    },
    topContent: {
        gap: 4,
    },
    imageBox: {
        width: "100%",
        height: 150,
        borderRadius: 8,
        overflow: "hidden",
        backgroundColor: colors.colorSurfaceAlt,
        position: "relative",
        marginBottom: 4,
    },
    image: {
        width: "100%",
        height: "100%",
    },
    ratingBadge: {
        position: "absolute",
        top: 6,
        left: 6,
        backgroundColor: "rgba(45, 25, 11, 0.9)",
        paddingHorizontal: 6,
        paddingVertical: 2,
        borderRadius: 4,
    },
    ratingBadgeText: {
        fontFamily: fonts.fontBodyBold,
        fontSize: 10,
        color: colors.colorCream,
    },
    categoryTag: {
        fontFamily: fonts.fontBodySemiBold,
        fontSize: 10,
        letterSpacing: 0.5,
        color: colors.colorAmberDark,
        textTransform: "uppercase",
    },
    title: {
        fontFamily: fonts.fontBodyBold,
        fontSize: 16,
        color: colors.colorBrown,
    },
    description: {
        fontFamily: fonts.fontBody,
        fontSize: 12,
        lineHeight: 16,
        color: colors.colorTextSecondary,
    },
    footerRow: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        paddingTop: 12,
    },
    priceText: {
        fontFamily: fonts.fontBodyBold,
        fontSize: 15,
        color: colors.colorBrown,
    },
    addButton: {
        width: 36,
        height: 36,
        borderRadius: 8,
        backgroundColor: colors.colorAmber,
        alignItems: "center",
        justifyContent: "center",
        shadowColor: colors.colorAmberDark,
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.2,
        shadowRadius: 3,
        elevation: 2,
    },
    plusIcon: {
        width: 13,
        height: 13,
    },
})
