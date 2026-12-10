import { StyleSheet } from "react-native"
import { colors } from "../../themes/colors"
import { fonts } from "../../themes/fonts"

export const styles = StyleSheet.create({
    safeArea: {
        flex: 1,
        backgroundColor: colors.colorWhite,
    },
    scroll: {
        flex: 1,
        backgroundColor: colors.colorWhite,
    },
    scrollContent: {
        paddingBottom: 20,
    },
    greetingSection: {
        paddingHorizontal: 20,
        paddingTop: 14,
        paddingBottom: 8,
        gap: 6,
    },
    greetingTitle: {
        fontFamily: fonts.fontBodyBold,
        fontSize: 22,
        color: colors.colorBrown,
    },
    addressButton: {
        flexDirection: "row",
        alignItems: "center",
        gap: 8,
    },
    pinIcon: {
        width: 12,
        height: 15,
    },
    addressText: {
        fontFamily: fonts.fontBodySemiBold,
        fontSize: 14,
        color: colors.colorBrown,
    },
    chevronIcon: {
        width: 8,
        height: 5,
    },
    searchSection: {
        flexDirection: "row",
        alignItems: "center",
        paddingHorizontal: 20,
        paddingVertical: 8,
        gap: 8,
    },
    searchInputBox: {
        flex: 1,
        height: 46,
        backgroundColor: colors.colorWhite,
        borderRadius: 12,
        flexDirection: "row",
        alignItems: "center",
        paddingHorizontal: 14,
        gap: 8,
        shadowColor: colors.colorBrown,
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.08,
        shadowRadius: 8,
        elevation: 3,
    },
    searchIcon: {
        width: 20,
        height: 16,
    },
    searchInput: {
        flex: 1,
        fontFamily: fonts.fontBody,
        fontSize: 14,
        color: colors.colorBrown,
    },
    filterButton: {
        width: 48,
        height: 48,
        borderRadius: 12,
        backgroundColor: colors.colorBrown,
        alignItems: "center",
        justifyContent: "center",
        shadowColor: colors.colorBrown,
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.16,
        shadowRadius: 8,
        elevation: 4,
    },
    filterIcon: {
        width: 17,
        height: 17,
    },
    productsSection: {
        paddingHorizontal: 20,
        paddingTop: 10,
        gap: 16,
    },
    productsHeader: {
        gap: 2,
    },
    productsTitle: {
        fontFamily: fonts.fontBodyBold,
        fontSize: 22,
        color: colors.colorBrown,
    },
    productsSubtitle: {
        fontFamily: fonts.fontBody,
        fontSize: 12,
        color: colors.colorTextSecondary,
    },
    productsGrid: {
        flexDirection: "row",
        flexWrap: "wrap",
        justifyContent: "space-between",
        rowGap: 16,
    },
    sealWrapper: {
        paddingHorizontal: 20,
        paddingTop: 24,
    },
    sealCard: {
        backgroundColor: colors.colorSurface,
        borderRadius: 16,
        padding: 16,
        flexDirection: "row",
        alignItems: "center",
        gap: 16,
    },
    sealIconCircle: {
        width: 64,
        height: 64,
        borderRadius: 32,
        backgroundColor: colors.colorBrown,
        alignItems: "center",
        justifyContent: "center",
    },
    sealIcon: {
        width: 22,
        height: 28,
    },
    sealText: {
        flex: 1,
        fontFamily: fonts.fontBody,
        fontSize: 12,
        lineHeight: 17,
        color: colors.colorTextSecondary,
    },
})
