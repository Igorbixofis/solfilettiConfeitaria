import { Image, Pressable, Text, View } from "react-native"
import heartIcon from "../../assets/images/icons/e93d714e17abddbe.png"
import plusIcon from "../../assets/images/icons/9a0d5f53f765e7f5.png"
import { styles } from "./style"

export const CardProduct = ({
    image,
    title,
    description,
    price,
    badge,
    badgeBg,
    badgeColor,
    isFavorite,
    onToggleFavorite,
    onAdd,
    onPress,
}) => {
    return (
        <Pressable style={styles.cardContainer} onPress={onPress}>
            <View style={styles.imageWrapper}>
                <Image source={image} style={styles.imgProduct} resizeMode="cover" />
                {badge ? (
                    <View style={[styles.badge, badgeBg ? { backgroundColor: badgeBg } : null]}>
                        <Text style={[styles.badgeText, badgeColor ? { color: badgeColor } : null]}>
                            {badge}
                        </Text>
                    </View>
                ) : null}
                <Pressable
                    style={[styles.favButton, isFavorite ? styles.favButtonActive : null]}
                    onPress={onToggleFavorite}
                >
                    <Image source={heartIcon} style={styles.heartIcon} resizeMode="contain" />
                </Pressable>
            </View>

            <View style={styles.contentBlock}>
                <View style={styles.textBlock}>
                    <Text style={styles.titleProduct} numberOfLines={2}>
                        {title}
                    </Text>
                    <Text style={styles.descriptionProduct} numberOfLines={2}>
                        {description}
                    </Text>
                </View>

                <View style={styles.footerRow}>
                    <Text style={styles.priceText}>{price}</Text>
                    <Pressable style={styles.btnAdd} onPress={onAdd}>
                        <Image source={plusIcon} style={styles.plusIcon} resizeMode="contain" />
                    </Pressable>
                </View>
            </View>
        </Pressable>
    )
}
