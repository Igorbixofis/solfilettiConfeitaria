import { StyleSheet } from "react-native"
import { colors } from "../../themes/colors"
import { fonts } from "../../themes/fonts"

export const styles = StyleSheet.create({
    cardContainer: {
        width: "47.5%",
        backgroundColor: colors.colorWhite,
        borderRadius: 12,
        padding: 8,
        justifyContent: "space-between",
        shadowColor: colors.colorBrown,
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.08,
        shadowRadius: 8,
        elevation: 3,
    },
    imageWrapper: {
        width: "100%",
        height: 148,
        borderRadius: 8,
        overflow: "hidden",
        backgroundColor: colors.colorSurface,
        position: "relative",
        marginBottom: 8,
    },
    imgProduct: {
        width: "100%",
        height: "100%",
    },
    badge: {
        position: "absolute",
        top: 8,
        left: 8,
        backgroundColor: colors.colorAmber,
        paddingHorizontal: 8,
        paddingVertical: 2,
        borderRadius: 999,
    },
    badgeText: {
        fontFamily: fonts.fontBodyBold,
        fontSize: 10,
        color: colors.colorAmberText,
    },
    favButton: {
        position: "absolute",
        top: 8,
        right: 8,
        width: 28,
        height: 28,
        borderRadius: 14,
        backgroundColor: "rgba(255, 255, 255, 0.85)",
        alignItems: "center",
        justifyContent: "center",
    },
    favButtonActive: {
        backgroundColor: colors.colorPeach,
    },
    heartIcon: {
        width: 13,
        height: 12,
    },
    contentBlock: {
        flex: 1,
        justifyContent: "space-between",
        gap: 8,
    },
    textBlock: {
        gap: 3,
    },
    titleProduct: {
        fontFamily: fonts.fontBodyBold,
        fontSize: 15,
        lineHeight: 20,
        color: colors.colorBrown,
    },
    descriptionProduct: {
        fontFamily: fonts.fontBody,
        fontSize: 12,
        lineHeight: 16,
        color: colors.colorTextSecondary,
    },
    footerRow: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        paddingTop: 4,
    },
    priceText: {
        fontFamily: fonts.fontBodyBold,
        fontSize: 15,
        color: colors.colorBrown,
    },
    btnAdd: {
        width: 36,
        height: 36,
        borderRadius: 8,
        backgroundColor: colors.colorYellow,
        alignItems: "center",
        justifyContent: "center",
        shadowColor: colors.colorAmberDark,
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.28,
        shadowRadius: 4,
        elevation: 2,
    },
    plusIcon: {
        width: 12,
        height: 12,
    },
})
