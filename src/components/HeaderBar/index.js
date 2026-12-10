import { Image, Pressable, Text, View } from "react-native"
import { useNavigation } from "@react-navigation/native"
import bagIcon from "../../assets/images/icons/36d2da0d35186c70.png"
import pinSmallIcon from "../../assets/images/icons/8ce6f39266fd7a42.png"
import chevronSmallIcon from "../../assets/images/icons/9c88a4e4dbacab04.png"
import { styles } from "./style"

export const HeaderBar = ({ bagCount = 2, deliveryLabel, largeBrand = false }) => {
    const navigation = useNavigation()

    return (
        <View style={styles.headerContainer}>
            <View style={styles.brandBlock}>
                <Text style={[styles.brandText, largeBrand ? styles.brandTextLarge : null]}>
                    SolFiletti
                </Text>
                {deliveryLabel ? (
                    <Pressable style={styles.deliveryRow}>
                        <Image source={pinSmallIcon} style={styles.pinSmall} resizeMode="contain" />
                        <Text style={styles.deliveryText} numberOfLines={1}>
                            {deliveryLabel}
                        </Text>
                        <Image source={chevronSmallIcon} style={styles.chevronSmall} resizeMode="contain" />
                    </Pressable>
                ) : null}
            </View>

            <View style={styles.actionsRow}>
                <Pressable
                    style={styles.bagButton}
                    onPress={() => navigation.navigate("order")}
                >
                    <Image source={bagIcon} style={styles.bagIcon} resizeMode="contain" />
                    <View style={styles.bagBadge}>
                        <Text style={styles.bagBadgeText}>{bagCount}</Text>
                    </View>
                </Pressable>
                <Pressable
                    style={styles.profileSlot}
                    onPress={() => navigation.navigate("profile")}
                />
            </View>
        </View>
    )
}
