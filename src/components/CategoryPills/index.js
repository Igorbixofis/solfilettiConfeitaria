import { Image, Pressable, ScrollView, Text, View } from "react-native"
import { useNavigation } from "@react-navigation/native"
import catPaoDeMel from "../../assets/images/icons/1af6a611f42a7fa4.png"
import catTrufas from "../../assets/images/icons/26bd25569fabe18e.png"
import catCones from "../../assets/images/icons/820f74bde8a33561.png"
import catPaes from "../../assets/images/icons/d74f3d1f70ac30ce.png"
import catKits from "../../assets/images/icons/157cc09c74dc76a4.png"
import catBolos from "../../assets/images/icons/cfaa77f308e6f9a4.png"
import { styles } from "./style"

const CATEGORIES = [
    { id: "pao-de-mel", label: "Pão de Mel", icon: catPaoDeMel, w: 17, h: 11 },
    { id: "trufas", label: "Trufas Nobres", icon: catTrufas, w: 15, h: 15 },
    { id: "cones", label: "Cones Trufados", icon: catCones, w: 14, h: 17 },
    { id: "paes", label: "Pães Caseiros", icon: catPaes, w: 15, h: 14 },
    { id: "kits", label: "Kits Presente", icon: catKits, w: 15, h: 16 },
    { id: "bolos", label: "Bolos Caseiros", icon: catBolos, w: 14, h: 15 },
]

export const CategoryPills = ({ selectedCategory, onSelectCategory }) => {
    const navigation = useNavigation()

    return (
        <View style={styles.container}>
            <View style={styles.headerRow}>
                <Text style={styles.sectionTitle}>Categorias</Text>
                <Pressable onPress={() => navigation.navigate("menu")}>
                    <Text style={styles.seeAllText}>Ver tudo</Text>
                </Pressable>
            </View>

            <ScrollView
                horizontal
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={styles.pillsScroll}
            >
                {CATEGORIES.map((item) => {
                    const isActive = selectedCategory === item.id
                    return (
                        <Pressable
                            key={item.id}
                            style={[styles.pill, isActive ? styles.pillActive : null]}
                            onPress={() => onSelectCategory(item.id)}
                        >
                            <Image
                                source={item.icon}
                                style={{ width: item.w, height: item.h }}
                                resizeMode="contain"
                            />
                            <Text style={[styles.pillText, isActive ? styles.pillTextActive : null]}>
                                {item.label}
                            </Text>
                        </Pressable>
                    )
                })}
            </ScrollView>
        </View>
    )
}
