import { useState } from "react"
import { Image, Pressable, ScrollView, Text, TextInput, View } from "react-native"
import { SafeAreaView } from "react-native-safe-area-context"
import { StatusBar } from "expo-status-bar"
import { useNavigation } from "@react-navigation/native"
import { HeaderBar } from "../../components/HeaderBar"
import { PromoCarousel } from "../../components/PromoCarousel"
import { CategoryPills } from "../../components/CategoryPills"
import { CardProduct } from "../../components/CardProduct"
import { BottomNav } from "../../components/BottomNav"
import { colors } from "../../themes/colors"
import pinIcon from "../../assets/images/icons/925e4960d419c54f.png"
import chevronDownIcon from "../../assets/images/icons/9d71ba09f9ddb201.png"
import searchIcon from "../../assets/images/icons/515924eadfcac9ad.png"
import filterIcon from "../../assets/images/icons/1a1c09d62421dccb.png"
import sealIcon from "../../assets/images/icons/204ba9130155b5db.png"
import homePaoDeMel from "../../assets/images/homePaoDeMel.png"
import homeConeTrufado from "../../assets/images/homeConeTrufado.png"
import homeCaixaTrufas from "../../assets/images/homeCaixaTrufas.png"
import homePaoCalabresa from "../../assets/images/homePaoCalabresa.png"
import { styles } from "./style"

const FEATURED_PRODUCTS = [
    {
        id: "1",
        category: "pao-de-mel",
        image: homePaoDeMel,
        title: "Pão de Mel",
        description: "Doce de leite cremoso da fazenda e cobertura...",
        price: "R$ 6,00",
        badge: "Mais Vendido",
        badgeBg: colors.colorAmber,
        badgeColor: colors.colorAmberText,
    },
    {
        id: "2",
        category: "cones",
        image: homeConeTrufado,
        title: "Cone Trufado",
        description: "Casquinha crocante recheada com Ninho...",
        price: "R$ 16,50",
    },
    {
        id: "3",
        category: "trufas",
        image: homeCaixaTrufas,
        title: "Caixa 6 Trufas diversos",
        description: "Pistache, Frutas Vermelhas, Maracujá e...",
        price: "R$ 34,90",
        badge: "Presente",
        badgeBg: colors.colorBeige,
        badgeColor: colors.colorBrown,
    },
    {
        id: "4",
        category: "paes",
        image: homePaoCalabresa,
        title: "Pão Caseiro de calabresa",
        description: "Massa ultra macia com recheio cremoso,...",
        price: "R$ 22,00",
        badge: "Fornada Nova",
        badgeBg: colors.colorPeach,
        badgeColor: colors.colorBrown,
    },
]

export const HomeScreen = () => {
    const navigation = useNavigation()
    const [searchText, setSearchText] = useState("")
    const [selectedCategory, setSelectedCategory] = useState("pao-de-mel")
    const [favorites, setFavorites] = useState({})
    const [bagCount, setBagCount] = useState(2)

    const toggleFavorite = (id) => {
        setFavorites((prev) => ({ ...prev, [id]: !prev[id] }))
    }

    const filteredProducts = FEATURED_PRODUCTS.filter((item) => {
        if (!searchText.trim()) return true
        const q = searchText.toLowerCase()
        return (
            item.title.toLowerCase().includes(q) ||
            item.description.toLowerCase().includes(q)
        )
    })

    return (
        <SafeAreaView style={styles.safeArea} edges={["top", "bottom"]}>
            <StatusBar style="dark" />
            <HeaderBar bagCount={bagCount} />

            <ScrollView
                style={styles.scroll}
                contentContainerStyle={styles.scrollContent}
                showsVerticalScrollIndicator={false}
            >
                <View style={styles.greetingSection}>
                    <Text style={styles.greetingTitle}>Olá, Camila!</Text>
                    <Pressable style={styles.addressButton}>
                        <Image source={pinIcon} style={styles.pinIcon} resizeMode="contain" />
                        <Text style={styles.addressText}>Rua das Flores, 120 - Centro</Text>
                        <Image
                            source={chevronDownIcon}
                            style={styles.chevronIcon}
                            resizeMode="contain"
                        />
                    </Pressable>
                </View>

                <View style={styles.searchSection}>
                    <View style={styles.searchInputBox}>
                        <Image source={searchIcon} style={styles.searchIcon} resizeMode="contain" />
                        <TextInput
                            style={styles.searchInput}
                            placeholder="Buscar pão de mel, trufas, cones..."
                            placeholderTextColor="rgba(79, 69, 63, 0.7)"
                            value={searchText}
                            onChangeText={setSearchText}
                        />
                    </View>
                    <Pressable
                        style={styles.filterButton}
                        onPress={() => navigation.navigate("menu")}
                    >
                        <Image source={filterIcon} style={styles.filterIcon} resizeMode="contain" />
                    </Pressable>
                </View>

                <PromoCarousel />

                <CategoryPills
                    selectedCategory={selectedCategory}
                    onSelectCategory={setSelectedCategory}
                />

                <View style={styles.productsSection}>
                    <View style={styles.productsHeader}>
                        <Text style={styles.productsTitle}>Mais Pedidos</Text>
                        <Text style={styles.productsSubtitle}>
                            As receitas com mais amor e afeto da SolFiletti
                        </Text>
                    </View>

                    <View style={styles.productsGrid}>
                        {filteredProducts.map((product) => (
                            <CardProduct
                                key={product.id}
                                image={product.image}
                                title={product.title}
                                description={product.description}
                                price={product.price}
                                badge={product.badge}
                                badgeBg={product.badgeBg}
                                badgeColor={product.badgeColor}
                                isFavorite={!!favorites[product.id]}
                                onToggleFavorite={() => toggleFavorite(product.id)}
                                onAdd={() => setBagCount((c) => c + 1)}
                                onPress={() => navigation.navigate("menu")}
                            />
                        ))}
                    </View>
                </View>

                <View style={styles.sealWrapper}>
                    <View style={styles.sealCard}>
                        <View style={styles.sealIconCircle}>
                            <Image source={sealIcon} style={styles.sealIcon} resizeMode="contain" />
                        </View>
                        <Text style={styles.sealText}>
                            Sem conservantes, com chocolate nobre e o amor da receita de família em cada pedaço.
                        </Text>
                    </View>
                </View>
            </ScrollView>

            <BottomNav activeTab="home" />
        </SafeAreaView>
    )
}
