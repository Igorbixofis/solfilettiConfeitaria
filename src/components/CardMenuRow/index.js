import { Image, Pressable, Text, View } from "react-native"
import starIcon from "../../assets/images/icons/c528311b74f61956.png"
import plusIcon from "../../assets/images/icons/cd6c7de4d83016b4.png"
import { styles } from "./style"

export const CardMenuRow = ({
    image,
    rating,
    reviews,
    tag,
    title,
    description,
    unit,
    price,
    onAdd,
    onPress,
}) => {
    return (
        <Pressable style={styles.card} onPress={onPress}>
            <View style={styles.imageBox}>
                <Image source={image} style={styles.image} resizeMode="cover" />
            </View>

            <View style={styles.infoColumn}>
                <View style={styles.topSection}>
                    <View style={styles.metaRow}>
                        <View style={styles.ratingRow}>
                            <Image source={starIcon} style={styles.starIcon} resizeMode="contain" />
                            <Text style={styles.ratingText}>{rating}</Text>
                            <Text style={styles.reviewsText}>({reviews})</Text>
                        </View>
                        <View style={styles.tagPill}>
                            <Text style={styles.tagText}>{tag}</Text>
                        </View>
                    </View>

                    <Text style={styles.title} numberOfLines={1}>
                        {title}
                    </Text>
                    <Text style={styles.description} numberOfLines={2}>
                        {description}
                    </Text>
                </View>

                <View style={styles.bottomRow}>
                    <View>
                        <Text style={styles.unitText}>{unit}</Text>
                        <Text style={styles.priceText}>{price}</Text>
                    </View>

                    <Pressable style={styles.addButton} onPress={onAdd}>
                        <Image source={plusIcon} style={styles.plusIcon} resizeMode="contain" />
                    </Pressable>
                </View>
            </View>
        </Pressable>
    )
}
