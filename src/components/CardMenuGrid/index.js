import { Image, Pressable, Text, View } from "react-native"
import plusIcon from "../../assets/images/icons/aec2d93e8395e356.png"
import { styles } from "./style"

export const CardMenuGrid = ({
    image,
    rating,
    categoryTag,
    title,
    description,
    price,
    onAdd,
    onPress,
}) => {
    return (
        <Pressable style={styles.card} onPress={onPress}>
            <View style={styles.topContent}>
                <View style={styles.imageBox}>
                    <Image source={image} style={styles.image} resizeMode="cover" />
                    {rating ? (
                        <View style={styles.ratingBadge}>
                            <Text style={styles.ratingBadgeText}>★ {rating}</Text>
                        </View>
                    ) : null}
                </View>

                <Text style={styles.categoryTag}>{categoryTag}</Text>
                <Text style={styles.title} numberOfLines={1}>
                    {title}
                </Text>
                <Text style={styles.description} numberOfLines={2}>
                    {description}
                </Text>
            </View>

            <View style={styles.footerRow}>
                <Text style={styles.priceText}>{price}</Text>
                <Pressable style={styles.addButton} onPress={onAdd}>
                    <Image source={plusIcon} style={styles.plusIcon} resizeMode="contain" />
                </Pressable>
            </View>
        </Pressable>
    )
}
