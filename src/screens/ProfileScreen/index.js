import { useState } from "react"
import { Image, Pressable, ScrollView, Text, View } from "react-native"
import { SafeAreaView } from "react-native-safe-area-context"
import { StatusBar } from "expo-status-bar"
import { useNavigation } from "@react-navigation/native"
import { HeaderBar } from "../../components/HeaderBar"
import { BottomNav } from "../../components/BottomNav"
import avatarImg from "../../assets/images/perfilAvatar.png"
import lastOrderImg from "../../assets/images/perfilUltimoPedido.png"
import crownBadgeIcon from "../../assets/images/icons/0c57299bfba6b58a.png"
import editIcon from "../../assets/images/icons/fa325ef53c46ce06.png"
import clubStarIcon from "../../assets/images/icons/e2396cf4bbca7ab9.png"
import walletIcon from "../../assets/images/icons/2d638f793d744dc3.png"
import addressBadgeIcon from "../../assets/images/icons/8f82cb368be12f10.png"
import couponBadgeIcon from "../../assets/images/icons/56123b662c079191.png"
import historyIcon from "../../assets/images/icons/901ff15272887d22.png"
import repeatIcon from "../../assets/images/icons/cacc4146a6d28b0d.png"
import heartFilledIcon from "../../assets/images/icons/fa5db0f7173ca748.png"
import chevronRightIcon from "../../assets/images/icons/fabc0a7f1263731a.png"
import partyIcon from "../../assets/images/icons/824e958c0ab87fb5.png"
import bellIcon from "../../assets/images/icons/3aee3dce3ff69248.png"
import homeSmallIcon from "../../assets/images/icons/0f75c0306b9ebd4c.png"
import paymentIcon from "../../assets/images/icons/6a9bb40b7a56903d.png"
import chatBannerIcon from "../../assets/images/icons/db7268e8e3bcbbeb.png"
import arrowRightIcon from "../../assets/images/icons/82988c280b8eaa55.png"
import faqIcon from "../../assets/images/icons/cea4ff5511ae5e89.png"
import shieldIcon from "../../assets/images/icons/d3189b88d2751909.png"
import logoutIcon from "../../assets/images/icons/6257436f7a689598.png"
import { styles } from "./style"

export const ProfileScreen = () => {
    const navigation = useNavigation()
    const [fornadaAlert, setFornadaAlert] = useState(true)

    return (
        <SafeAreaView style={styles.safeArea} edges={["top", "bottom"]}>
            <StatusBar style="dark" />
            <HeaderBar bagCount={2} />

            <ScrollView
                style={styles.scroll}
                contentContainerStyle={styles.scrollContent}
                showsVerticalScrollIndicator={false}
            >
                <View style={styles.profileCard}>
                    <View style={styles.profileGlow} />

                    <View style={styles.userRow}>
                        <View style={styles.userLeft}>
                            <View style={styles.avatarWrapper}>
                                <Image source={avatarImg} style={styles.avatarImg} resizeMode="cover" />
                                <View style={styles.avatarBadge}>
                                    <Image
                                        source={crownBadgeIcon}
                                        style={styles.crownIcon}
                                        resizeMode="contain"
                                    />
                                </View>
                            </View>

                            <View style={styles.userDetails}>
                                <Text style={styles.userName}>Camila Silveira</Text>
                                <Text style={styles.userContact}>camila.silveira@email.com</Text>
                                <Text style={styles.userContact}>(11) 98765-4321</Text>
                            </View>
                        </View>

                        <Pressable style={styles.editButton}>
                            <Image source={editIcon} style={styles.editIcon} resizeMode="contain" />
                        </Pressable>
                    </View>

                    <View style={styles.loyaltyCard}>
                        <View style={styles.loyaltyHeader}>
                            <View style={styles.loyaltyTitleRow}>
                                <Image source={clubStarIcon} style={styles.clubStarIcon} resizeMode="contain" />
                                <Text style={styles.loyaltyClubTitle}>CLUBE DE AFETO SOLFILETTI</Text>
                            </View>
                            <View style={styles.levelBadge}>
                                <Text style={styles.levelBadgeText}>Nível 2</Text>
                            </View>
                        </View>

                        <View style={styles.pointsRow}>
                            <Text style={styles.pointsNumber}>420</Text>
                            <Text style={styles.pointsLabel}>Pontos de Doçura</Text>
                        </View>

                        <Text style={styles.loyaltyDesc}>
                            Equivalente a{" "}
                            <Text style={styles.loyaltyHighlight}>R$ 21,00 off</Text> no seu próximo
                            pão de mel ou encomenda especial.
                        </Text>

                        <View style={styles.progressBlock}>
                            <View style={styles.progressLabelsRow}>
                                <Text style={styles.progressLabelText}>
                                    Rumo a: Mestre Açucarado
                                </Text>
                                <Text style={styles.progressLabelText}>420 / 600 pts</Text>
                            </View>
                            <View style={styles.progressBarBg}>
                                <View style={styles.progressBarFill} />
                            </View>
                        </View>
                    </View>
                </View>

                <View style={styles.shortcutsRow}>
                    <Pressable style={styles.shortcutCard}>
                        <View style={styles.shortcutIconPeach}>
                            <Image source={walletIcon} style={styles.iconWallet} resizeMode="contain" />
                        </View>
                        <Text style={styles.shortcutTitle}>Carteira</Text>
                        <Text style={styles.shortcutSub}>2 cartões</Text>
                    </Pressable>

                    <Pressable style={styles.shortcutCard}>
                        <View style={styles.shortcutIconPeach}>
                            <Image source={addressBadgeIcon} style={styles.iconPin} resizeMode="contain" />
                        </View>
                        <Text style={styles.shortcutTitle}>Endereços</Text>
                        <Text style={styles.shortcutSub}>2 salvos</Text>
                    </Pressable>

                    <Pressable style={styles.shortcutCard}>
                        <View style={styles.shortcutIconAmber}>
                            <Image source={couponBadgeIcon} style={styles.iconCoupon} resizeMode="contain" />
                        </View>
                        <Text style={styles.shortcutTitle}>Cupons</Text>
                        <Text style={styles.shortcutSubActive}>2 ativos</Text>
                    </Pressable>
                </View>

                <View style={styles.lastOrderCard}>
                    <View style={styles.lastOrderHeader}>
                        <View style={styles.lastOrderTitleRow}>
                            <Image source={historyIcon} style={styles.historyIcon} resizeMode="contain" />
                            <Text style={styles.lastOrderHeading}>Último Pedido Concluído</Text>
                        </View>
                        <Text style={styles.lastOrderDate}>Ontem, 16:40</Text>
                    </View>

                    <View style={styles.lastOrderBody}>
                        <Image source={lastOrderImg} style={styles.lastOrderImg} resizeMode="cover" />
                        <View style={styles.lastOrderInfo}>
                            <Text style={styles.lastOrderId}>Pedido #SF-4829</Text>
                            <Text style={styles.lastOrderDesc} numberOfLines={2}>
                                2x Pão de Mel Especial Doce de Leite &amp; 1x Cone Trufado
                            </Text>
                            <Text style={styles.lastOrderPrice}>R$ 48,00</Text>
                        </View>
                    </View>

                    <View style={styles.lastOrderActions}>
                        <Pressable
                            style={styles.repeatButton}
                            onPress={() => navigation.navigate("order")}
                        >
                            <Image source={repeatIcon} style={styles.repeatIcon} resizeMode="contain" />
                            <Text style={styles.repeatButtonText}>Repetir Pedido</Text>
                        </Pressable>

                        <Pressable
                            style={styles.receiptButton}
                            onPress={() => navigation.navigate("order")}
                        >
                            <Text style={styles.receiptButtonText}>Recibo</Text>
                        </Pressable>
                    </View>
                </View>

                <View style={styles.sectionBlock}>
                    <View style={styles.sectionHeaderRow}>
                        <Text style={styles.sectionTitle}>Minhas Delícias &amp; Afeto</Text>
                        <Pressable onPress={() => navigation.navigate("menu")}>
                            <Text style={styles.seeAllLink}>Ver todas</Text>
                        </Pressable>
                    </View>

                    <Pressable style={styles.listCardRow}>
                        <View style={styles.listRowLeft}>
                            <View style={styles.circleSurface}>
                                <Image source={heartFilledIcon} style={styles.heartIcon} resizeMode="contain" />
                            </View>
                            <View style={styles.listTextCol}>
                                <Text style={styles.listRowTitle}>Doces Favoritos</Text>
                                <Text style={styles.listRowSub} numberOfLines={1}>
                                    4 itens salvos (Pão de Mel, Cone Trufado Ninho...)
                                </Text>
                            </View>
                        </View>
                        <Image source={chevronRightIcon} style={styles.chevronRight} resizeMode="contain" />
                    </Pressable>

                    <Pressable style={styles.listCardRow}>
                        <View style={styles.listRowLeft}>
                            <View style={styles.circlePeach}>
                                <Image source={partyIcon} style={styles.partyIcon} resizeMode="contain" />
                            </View>
                            <View style={styles.listTextCol}>
                                <View style={styles.titleWithBadge}>
                                    <Text style={styles.listRowTitle}>Datas Especiais</Text>
                                    <View style={styles.upcomingBadge}>
                                        <Text style={styles.upcomingBadgeText}>1 próxima</Text>
                                    </View>
                                </View>
                                <Text style={styles.listRowSub} numberOfLines={1}>
                                    Aniversário do Lucas (14/Out) • Ganhe 15% off
                                </Text>
                            </View>
                        </View>
                        <Image source={chevronRightIcon} style={styles.chevronRight} resizeMode="contain" />
                    </Pressable>
                </View>

                <View style={styles.sectionBlock}>
                    <Text style={styles.sectionTitle}>Preferências da Confeitaria</Text>

                    <View style={styles.groupCard}>
                        <View style={styles.prefRow}>
                            <View style={styles.prefLeft}>
                                <View style={styles.circleAmberSoft}>
                                    <Image source={bellIcon} style={styles.bellIcon} resizeMode="contain" />
                                </View>
                                <View style={styles.listTextCol}>
                                    <Text style={styles.listRowTitle}>Avisos de Fornada Quente</Text>
                                    <Text style={styles.listRowSub}>
                                        Notificar quando o Pão de Mel ou o Pão Rústico acabarem de sair do forno
                                    </Text>
                                </View>
                            </View>

                            <Pressable
                                style={[
                                    styles.toggleTrack,
                                    !fornadaAlert ? styles.toggleTrackOff : null,
                                ]}
                                onPress={() => setFornadaAlert((v) => !v)}
                            >
                                <View
                                    style={[
                                        styles.toggleThumb,
                                        fornadaAlert ? styles.toggleThumbOn : styles.toggleThumbOff,
                                    ]}
                                />
                            </Pressable>
                        </View>

                        <Pressable style={styles.prefRow}>
                            <View style={styles.prefLeft}>
                                <View style={styles.circleSurface}>
                                    <Image source={homeSmallIcon} style={styles.homeSmallIcon} resizeMode="contain" />
                                </View>
                                <View style={styles.listTextCol}>
                                    <Text style={styles.listRowTitle}>Entrega Padrão</Text>
                                    <Text style={styles.listRowSub}>
                                        Rua das Flores, 120 - Jardins (Casa)
                                    </Text>
                                </View>
                            </View>
                            <Image source={chevronRightIcon} style={styles.chevronRight} resizeMode="contain" />
                        </Pressable>

                        <Pressable style={styles.prefRow}>
                            <View style={styles.prefLeft}>
                                <View style={styles.circleSurface}>
                                    <Image source={paymentIcon} style={styles.paymentIcon} resizeMode="contain" />
                                </View>
                                <View style={styles.listTextCol}>
                                    <Text style={styles.listRowTitle}>Formas de Pagamento</Text>
                                    <Text style={styles.listRowSub}>
                                        Mastercard •••• 9012 (Padrão) + PIX
                                    </Text>
                                </View>
                            </View>
                            <Image source={chevronRightIcon} style={styles.chevronRight} resizeMode="contain" />
                        </Pressable>
                    </View>
                </View>

                <View style={styles.sectionBlock}>
                    <Text style={styles.sectionTitle}>Atendimento &amp; Ajuda</Text>

                    <Pressable style={styles.supportBanner}>
                        <View style={styles.supportBannerLeft}>
                            <View style={styles.supportIconCircle}>
                                <Image source={chatBannerIcon} style={styles.chatBannerIcon} resizeMode="contain" />
                            </View>
                            <View style={styles.listTextCol}>
                                <Text style={styles.supportTitle}>Falar com o Ateliê da Sol</Text>
                                <Text style={styles.supportSubtitle} numberOfLines={1}>
                                    Tire dúvidas sobre encomendas e alérgenos
                                </Text>
                            </View>
                        </View>
                        <Image source={arrowRightIcon} style={styles.arrowRightIcon} resizeMode="contain" />
                    </Pressable>

                    <View style={styles.faqCard}>
                        <Pressable style={styles.faqRow}>
                            <View style={styles.faqLeft}>
                                <Image source={faqIcon} style={styles.faqIcon} resizeMode="contain" />
                                <Text style={styles.faqText}>
                                    Perguntas Frequentes (FAQ &amp; Entrega Fresca)
                                </Text>
                            </View>
                            <Image source={chevronRightIcon} style={styles.chevronRight} resizeMode="contain" />
                        </Pressable>

                        <Pressable style={styles.faqRow}>
                            <View style={styles.faqLeft}>
                                <Image source={shieldIcon} style={styles.shieldIcon} resizeMode="contain" />
                                <Text style={styles.faqText}>Privacidade e Termos de Uso</Text>
                            </View>
                            <Image source={chevronRightIcon} style={styles.chevronRight} resizeMode="contain" />
                        </Pressable>
                    </View>
                </View>

                <View style={styles.logoutSection}>
                    <Pressable
                        style={styles.logoutButton}
                        onPress={() => navigation.navigate("start")}
                    >
                        <Image source={logoutIcon} style={styles.logoutIcon} resizeMode="contain" />
                        <Text style={styles.logoutText}>Sair da Conta</Text>
                    </Pressable>

                    <View style={styles.versionBlock}>
                        <Text style={styles.versionBrand}>SolFiletti Doces</Text>
                        <Text style={styles.versionNumber}>
                            Confeitaria Artesanal • v2.4.1 (Build 184)
                        </Text>
                        <Text style={styles.versionTagline}>
                            Feito à mão com afeto e chocolate puro
                        </Text>
                    </View>
                </View>
            </ScrollView>

            <BottomNav activeTab="profile" />
        </SafeAreaView>
    )
}
