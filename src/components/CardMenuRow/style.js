import { StyleSheet } from "react-native"
import { colors } from "../../themes/colors"
import { fonts } from "../../themes/fonts"

export const styles = StyleSheet.create({
    card: {
        flexDirection: "row",
        backgroundColor: colors.colorWhite,
        borderRadius: 12,
        padding: 10,
        gap: 14,
        shadowColor: colors.colorBrown,
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.06,
        shadowRadius: 8,
        elevation: 2,
    },
    imageBox: {
        width: 112,
        height: 112,
        borderRadius: 8,
        overflow: "hidden",
        backgroundColor: colors.colorSurfaceAlt,
    },
    image: {
        width: "100%",
        height: "100%",
    },
    infoColumn: {
        flex: 1,
        justifyContent: "space-between",
        gap: 6,
    },
    topSection: {
        gap: 3,
    },
    metaRow: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
    },
    ratingRow: {
        flexDirection: "row",
        alignItems: "center",
        gap: 3,
    },
    starIcon: {
        width: 11,
        height: 11,
    },
    ratingText: {
        fontFamily: fonts.fontBodyBold,
        fontSize: 10,
        color: colors.colorAmber,
    },
    reviewsText: {
        fontFamily: fonts.fontBody,
        fontSize: 10,
        color: colors.colorTextSecondary,
    },
    tagPill: {
        backgroundColor: colors.colorPeachLight,
        paddingHorizontal: 7,
        paddingVertical: 2,
        borderRadius: 999,
    },
    tagText: {
        fontFamily: fonts.fontBodyMedium,
        fontSize: 10,
        color: colors.colorAmberDark,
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
    bottomRow: {
        flexDirection: "row",
        alignItems: "flex-end",
        justifyContent: "space-between",
    },
    unitText: {
        fontFamily: fonts.fontBodyBold,
        fontSize: 9,
        letterSpacing: 0.4,
        color: colors.colorTextMuted,
        textTransform: "uppercase",
    },
    priceText: {
        fontFamily: fonts.fontBodyBold,
        fontSize: 16,
        color: colors.colorBrown,
    },
    addButton: {
        width: 40,
        height: 40,
        borderRadius: 8,
        backgroundColor: colors.colorAmber,
        alignItems: "center",
        justifyContent: "center",
        shadowColor: colors.colorAmberDark,
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.25,
        shadowRadius: 4,
        elevation: 2,
    },
    plusIcon: {
        width: 14,
        height: 14,
    },
})
