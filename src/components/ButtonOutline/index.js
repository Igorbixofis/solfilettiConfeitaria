import { Pressable, Text } from "react-native"
import { styles } from "./style"

export const ButtonOutline = ({ title, onPress, borderColor, textColor }) => {
    return (
        <Pressable
            style={[styles.btnOutline, borderColor ? { borderColor } : null]}
            onPress={onPress}
        >
            <Text style={[styles.txtBtnOutline, textColor ? { color: textColor } : null]}>
                {title}
            </Text>
        </Pressable>
    )
}
