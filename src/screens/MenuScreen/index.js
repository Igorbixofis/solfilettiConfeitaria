import { useState } from "react"
import { Image, Pressable, ScrollView, Text, TextInput, View } from "react-native"
import { SafeAreaView } from "react-native-safe-area-context"
import { StatusBar } from "expo-status-bar"
import { useNavigation } from "@react-navigation/native"
import { HeaderBar } from "../../components/HeaderBar"
import { CardMenuRow } from "../../components/CardMenuRow"
import { CardMenuGrid } from "../../components/CardMenuGrid"
import { BottomNav } from "../../components/BottomNav"
import searchIcon from "../../assets/images/icons/1859d1612df6381b.png"
import filterIcon from "../../assets/images/icons/79892b539e91064c.png"
import leafIcon from "../../assets/images/icons/8e85a98e911787f1.png"
import starChipIcon from "../../assets/images/icons/c32181f500844dda.png"
import sortArrowIcon from "../../assets/images/icons/9c8bb9eadde71cea.png"
import croissantIcon from "../../assets/images/icons/7a75a9656fa83025.png"
import giftIcon from "../../assets/images/icons/41c32f96c2b01563.png"
import imgPaoTradicional from "../../assets/images/menuPaoDeMelTradicional.png"
import imgPaoPrestigio from "../../assets/images/menuPaoDeMelPrestigio.png"
import imgConeFerrero from "../../assets/images/menuConeFerrero.png"
import imgConeMorango from "../../assets/images/menuConeMorango.png"
import imgTrufaLimao from "../../assets/images/menuTrufaLimao.png"
import imgTrufa70 from "../../assets/images/menuTrufa70.png"
import imgPaoBatata from "../../assets/images/menuPaoBatata.png"
import { styles } from "./style"

const FILTER_CHIPS = [
    { id: "todos", label: "Todos" },
    { id: "pao-de-mel", label: "Pão de Mel" },
    { id: "trufas", label: "Trufas" },
    { id: "cones", label: "Cones Trufados" },
    { id: "paes", label: "🥖 Pães Caseiros" },
    { id: "fit", label: "Sem Glúten / Fit", icon: leafIcon, iconSize: 10 },
    { id: "avaliados", label: "Mais Avaliados (4.8+)", icon: starChipIcon, iconSize: 11 },
]

export const MenuScreen = () => {
    const navigation = useNavigation()
    const [searchText, setSearchText] = useState("")
    const [selectedFilter, setSelectedFilter] = useState("todos")
    const [bagCount, setBagCount] = useState(2)

    const handleAdd = () => setBagCount((c) => c + 1)

    const showPaoDeMel =
        selectedFilter === "todos" ||
        selectedFilter === "pao-de-mel" ||
        selectedFilter === "avaliados"
    const showConesTrufas =
        selectedFilter === "todos" ||
        selectedFilter === "trufas" ||
        selectedFilter === "cones" ||
        selectedFilter === "avaliados"
    const showPaes =
        selectedFilter === "todos" ||
        selectedFilter === "paes" ||
        selectedFilter === "avaliados"

    return (
        <SafeAreaView style={styles.safeArea} edges={["top", "bottom"]}>
            <StatusBar style="dark" />
            <HeaderBar
                bagCount={bagCount}
                deliveryLabel="Entregar: Jardins • 35-45m"
                largeBrand
            />

            <View style={styles.subBar}>
                <View style={styles.searchRow}>
                    <View style={styles.searchBox}>
                        <Image source={searchIcon} style={styles.searchIcon} resizeMode="contain" />
                        <TextInput
                            style={styles.searchInput}
                            placeholder="O que você deseja saborear hoje?"
                            placeholderTextColor="#81756E"
                            value={searchText}
                            onChangeText={setSearchText}
                        />
                    </View>
                    <Pressable style={styles.filterBtn}>
                        <Image source={filterIcon} style={styles.filterIcon} resizeMode="contain" />
                        <View style={styles.filterBadge}>
                            <Text style={styles.filterBadgeText}>2</Text>
                        </View>
                    </Pressable>
                </View>

                <ScrollView
                    horizontal
                    showsHorizontalScrollIndicator={false}
                    contentContainerStyle={styles.chipsScroll}
                >
                    {FILTER_CHIPS.map((chip) => {
                        const active = selectedFilter === chip.id
                        return (
                            <Pressable
                                key={chip.id}
                                style={[styles.chip, active ? styles.chipActive : null]}
                                onPress={() => setSelectedFilter(chip.id)}
                            >
                                {chip.icon ? (
                                    <Image
                                        source={chip.icon}
                                        style={{ width: chip.iconSize, height: chip.iconSize }}
                                        resizeMode="contain"
                                    />
                                ) : null}
                                <Text style={[styles.chipText, active ? styles.chipTextActive : null]}>
                                    {chip.label}
                                </Text>
                            </Pressable>
                        )
                    })}
                </ScrollView>

                <View style={styles.sortRow}>
                    <Text style={styles.sortLabel}>Ordenar por:</Text>
                    <Text style={styles.sortValue}>Relevância</Text>
                    <Image source={sortArrowIcon} style={styles.sortArrow} resizeMode="contain" />
                </View>
            </View>

            <ScrollView
                style={styles.scroll}
                contentContainerStyle={styles.scrollContent}
                showsVerticalScrollIndicator={false}
            >
                <View style={styles.bakeryBanner}>
                    <View style={styles.bakeryRing} />
                    <View style={styles.bakeryTextBlock}>
                        <View style={styles.bakeryTopRow}>
                            <View style={styles.fornadaBadge}>
                                <Text style={styles.fornadaBadgeText}>FORNADA DO DIA</Text>
                            </View>
                            <Text style={styles.fornadaHours}>• 08:30 &amp; 14:00</Text>
                        </View>
                        <Text style={styles.bakeryTitle}>Massa fofinha com mel puro</Text>
                        <Text style={styles.bakerySubtitle}>
                            Especiarias selecionadas e chocolate belga temperado à perfeição.
                        </Text>
                    </View>
                    <View style={styles.bakeryIconCircle}>
                        <Image source={croissantIcon} style={styles.croissantIcon} resizeMode="contain" />
                    </View>
                </View>

                {showPaoDeMel ? (
                    <View style={styles.section}>
                        <View style={styles.sectionHeader}>
                            <View>
                                <Text style={styles.sectionEyebrow}>A ESSÊNCIA DA CASA</Text>
                                <Text style={styles.sectionTitle}>Pães de Mel Especiais</Text>
                            </View>
                            <View style={styles.countPill}>
                                <Text style={styles.countPillText}>3 itens</Text>
                            </View>
                        </View>

                        <View style={styles.sectionList}>
                            <CardMenuRow
                                image={imgPaoTradicional}
                                rating="4.9"
                                reviews="184"
                                tag="Pronta entrega"
                                title="Pão de Mel Tradicional"
                                description="Cobertura espessa de chocolate nobre, especiarias secretas da..."
                                unit="UNIDADE INDIVIDUAL"
                                price="R$ 12,00"
                                onAdd={handleAdd}
                                onPress={() => navigation.navigate("order")}
                            />
                            <CardMenuRow
                                image={imgPaoPrestigio}
                                rating="4.9"
                                reviews="92"
                                tag="Pronta entrega"
                                title="Pão de Mel Prestígio"
                                description="Coco cremoso de colher cozido lentamente envolto em pão de..."
                                unit="APROXIMADAMENTE 90G"
                                price="R$ 13,50"
                                onAdd={handleAdd}
                                onPress={() => navigation.navigate("order")}
                            />
                        </View>
                    </View>
                ) : null}

                {showConesTrufas ? (
                    <View style={styles.section}>
                        <View style={styles.sectionHeader}>
                            <Text style={styles.sectionTitle}>Cones Trufados &amp; Trufas</Text>
                            <View style={styles.countPill}>
                                <Text style={styles.countPillText}>4 itens</Text>
                            </View>
                        </View>

                        <View style={styles.gridTwoCol}>
                            <CardMenuGrid
                                image={imgConeFerrero}
                                rating="4.9"
                                categoryTag="CONE CROCANTE"
                                title="Ferrero Artesanal"
                                description="Casquinha selada em chocolate com ganache..."
                                price="R$ 17,90"
                                onAdd={handleAdd}
                                onPress={() => navigation.navigate("order")}
                            />
                            <CardMenuGrid
                                image={imgConeMorango}
                                rating="4.8"
                                categoryTag="FRUTA FRESCA"
                                title="Morango & Belga"
                                description="Geleia caseira de morangos com ganache..."
                                price="R$ 16,90"
                                onAdd={handleAdd}
                                onPress={() => navigation.navigate("order")}
                            />
                            <CardMenuGrid
                                image={imgTrufaLimao}
                                categoryTag="TRUFA NOBRE"
                                title="Limão Siciliano"
                                description="Chocolate branco nobre e redução fresca de limão..."
                                price="R$ 6,50"
                                onAdd={handleAdd}
                                onPress={() => navigation.navigate("order")}
                            />
                            <CardMenuGrid
                                image={imgTrufa70}
                                categoryTag="TRUFA NOBRE"
                                title="70% com Flor de Sal"
                                description="Chocolate amargo intenso finalizado com..."
                                price="R$ 6,50"
                                onAdd={handleAdd}
                                onPress={() => navigation.navigate("order")}
                            />
                        </View>
                    </View>
                ) : null}

                {showPaes ? (
                    <View style={styles.section}>
                        <View style={styles.sectionHeader}>
                            <Text style={styles.sectionTitle}>Pães Caseiros Quentinhos</Text>
                            <View style={styles.countPill}>
                                <Text style={styles.countPillText}>2 itens</Text>
                            </View>
                        </View>

                        <CardMenuRow
                            image={imgPaoBatata}
                            rating="4.9"
                            reviews="112"
                            tag="Fresco do dia"
                            title="Pão de Batata Artesanal"
                            description="Massa ultra macia feita com batatas frescas e manteiga pura..."
                            unit="FILÃO INTEIRO ~450G"
                            price="R$ 18,00"
                            onAdd={handleAdd}
                            onPress={() => navigation.navigate("order")}
                        />
                    </View>
                ) : null}

                <View style={styles.section}>
                    <Text style={styles.sectionTitle}>Kits &amp; Lembranças</Text>
                    <View style={styles.kitsBanner}>
                        <View style={styles.kitsIconCircle}>
                            <Image source={giftIcon} style={styles.giftIcon} resizeMode="contain" />
                        </View>
                        <View style={styles.kitsTextBlock}>
                            <Text style={styles.kitsTitle}>Personalize para sua Celebração</Text>
                            <Text style={styles.kitsSubtitle}>
                                Caixas para casamento, aniversários e datas comemorativas sob encomenda.
                            </Text>
                        </View>
                        <Pressable
                            style={styles.kitsButton}
                            onPress={() => navigation.navigate("profile")}
                        >
                            <Text style={styles.kitsButtonText}>Consultar</Text>
                        </Pressable>
                    </View>
                </View>
            </ScrollView>

            <BottomNav activeTab="menu" />
        </SafeAreaView>
    )
}
