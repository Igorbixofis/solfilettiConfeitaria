import { Image, Pressable, ScrollView, Text, View } from "react-native"
import { useNavigation } from "@react-navigation/native"
import couponIcon from "../../assets/images/icons/521ff2cdfd7a5745.png"
import arrowIcon from "../../assets/images/icons/45ad203ec17f5ce2.png"
import sparkleIcon from "../../assets/images/icons/0dd24de82c952fb2.png"
import truckIcon from "../../assets/images/icons/f5569d907b5ba66f.png"
import { styles } from "./style"

export const PromoCarousel = () => {
    const navigation = useNavigation()

    return (
        <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.carouselContent}
        >
            <View style={styles.cardDark}>
                <View style={styles.cardGlow} />
                <View style={styles.topRow}>
                    <View style={styles.badgeAmber}>
                        <Text style={styles.badgeAmberText}>15% OFF</Text>
                    </View>
                    <View style={styles.couponRow}>
                        <Image source={couponIcon} style={styles.couponIcon} resizeMode="contain" />
                        <Text style={styles.couponText}>MEL15</Text>
                    </View>
                </View>

                <View style={styles.bodyBlock}>
                    <Text style={styles.titleFestival}>Festival do Pão de Mel</Text>
                    <Text style={styles.subtitleWarm}>
                        Massa de especiarias puras &amp; muito doce de leite artesanal.
                    </Text>
                </View>

                <View style={styles.bottomRow}>
                    <Pressable
                        style={styles.ctaBrown}
                        onPress={() => navigation.navigate("menu")}
                    >
                        <Text style={styles.ctaWhiteText}>Aproveitar</Text>
                        <Image source={arrowIcon} style={styles.arrowIcon} resizeMode="contain" />
                    </Pressable>
                    <Text style={styles.validText}>Válido até domingo</Text>
                </View>
            </View>

            <View style={styles.cardWarm}>
                <View style={styles.topRow}>
                    <View style={styles.badgePeach}>
                        <Text style={styles.badgeDarkText}>FRESCO HOJE</Text>
                    </View>
                    <Image source={sparkleIcon} style={styles.sparkleIcon} resizeMode="contain" />
                </View>

                <View style={styles.bodyBlock}>
                    <Text style={styles.titleWhite}>Trufas Belgas Nobres</Text>
                    <Text style={styles.subtitleSand}>
                        Camadas aveludadas de chocolate 70% e pistache iraniano.
                    </Text>
                </View>

                <View style={styles.bottomRow}>
                    <Pressable
                        style={styles.ctaAmber}
                        onPress={() => navigation.navigate("menu")}
                    >
                        <Text style={styles.ctaAmberText}>Ver Sabores</Text>
                    </Pressable>
                    <Text style={styles.limitedText}>Lote Limitado</Text>
                </View>
            </View>

            <View style={styles.cardLight}>
                <View style={styles.topRow}>
                    <View style={styles.badgeAmber}>
                        <Text style={styles.badgeAmberText}>ESPECIAL</Text>
                    </View>
                    <Image source={truckIcon} style={styles.truckIcon} resizeMode="contain" />
                </View>

                <View style={styles.bodyBlock}>
                    <Text style={styles.titleBrown}>Entrega Grátis</Text>
                    <Text style={styles.subtitleMuted}>
                        Para pedidos a partir de R$ 50,00 entregues no seu aconchego.
                    </Text>
                </View>

                <Pressable onPress={() => navigation.navigate("menu")}>
                    <Text style={styles.linkAmber}>Adicione ao carrinho →</Text>
                </Pressable>
            </View>
        </ScrollView>
    )
}
