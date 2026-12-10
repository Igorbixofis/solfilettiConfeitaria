import { StyleSheet } from "react-native"
import { colors } from "../../themes/colors"
import { fonts } from "../../themes/fonts"

export const styles = StyleSheet.create({
    container: {
        gap: 10,
        paddingVertical: 12,
    },
    headerRow: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        paddingHorizontal: 20,
    },
    sectionTitle: {
        fontFamily: fonts.fontBodyBold,
        fontSize: 18,
        color: colors.colorBrown,
    },
    seeAllText: {
        fontFamily: fonts.fontBodySemiBold,
        fontSize: 12,
        color: colors.colorAmberDark,
    },
    pillsScroll: {
        paddingHorizontal: 20,
        gap: 10,
        paddingVertical: 2,
    },
    pill: {
        flexDirection: "row",
        alignItems: "center",
        gap: 8,
        backgroundColor: colors.colorWhite,
        paddingHorizontal: 14,
        paddingVertical: 8,
        borderRadius: 999,
        shadowColor: colors.colorBrown,
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.08,
        shadowRadius: 3,
        elevation: 2,
    },
    pillActive: {
        backgroundColor: colors.colorBrown,
    },
    pillText: {
        fontFamily: fonts.fontBodyMedium,
        fontSize: 12,
        color: colors.colorBrown,
    },
    pillTextActive: {
        fontFamily: fonts.fontBodyBold,
        color: colors.colorWhite,
    },
})
