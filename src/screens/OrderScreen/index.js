import { useState } from "react"
import { Image, Pressable, ScrollView, Text, View } from "react-native"
import { SafeAreaView } from "react-native-safe-area-context"
import { StatusBar } from "expo-status-bar"
import { useNavigation } from "@react-navigation/native"
import { BottomNav } from "../../components/BottomNav"
import backIcon from "../../assets/images/icons/d4d8982edebbfd76.png"
import checkIcon from "../../assets/images/icons/908a50ee59b2baf4.png"
import flameIcon from "../../assets/images/icons/f35051a0ff02ea82.png"
import motoIcon from "../../assets/images/icons/92252047f807109d.png"
import pinStepIcon from "../../assets/images/icons/a85dc318ef6e0eb7.png"
import storeMapIcon from "../../assets/images/icons/d4b321f953c467e6.png"
import routeLineImg from "../../assets/images/icons/c291013151c91a3c.png"
import courierMapIcon from "../../assets/images/icons/63ab88ffb48d593e.png"
import courierDotImg from "../../assets/images/icons/4503bda97678dd58.png"
import houseMapIcon from "../../assets/images/icons/3bb71177480de195.png"
import recenterIcon from "../../assets/images/icons/ad27676397855ef1.png"
import verifiedIcon from "../../assets/images/icons/5c726a6ffff7cc61.png"
import starIcon from "../../assets/images/icons/46f46db9b6141a77.png"
import phoneIcon from "../../assets/images/icons/02f708a95f66f13c.png"
import chatIcon from "../../assets/images/icons/a2322e1bab3e1790.png"
import pinCodeIcon from "../../assets/images/icons/9b6b399ef401f548.png"
import addressPinIcon from "../../assets/images/icons/ecfd71840f33e2af.png"
import infoIcon from "../../assets/images/icons/099d458e22c53d3a.png"
import bagSummaryIcon from "../../assets/images/icons/dffc25c1b5f70970.png"
import chevronDownIcon from "../../assets/images/icons/cc7cb3c03bd63a82.png"
import helpIcon from "../../assets/images/icons/6fd069640c6c4c62.png"
import receiptIcon from "../../assets/images/icons/88e77afe4e15d3c4.png"
import shareIcon from "../../assets/images/icons/433013d80bc85cfe.png"
import mapaImg from "../../assets/images/pedidoMapa.png"
import entregadorImg from "../../assets/images/pedidoEntregador.png"
import itemPaoDeMelImg from "../../assets/images/pedidoItemPaoDeMel.png"
import itemConeFerreroImg from "../../assets/images/pedidoItemConeFerrero.png"
import itemCaixinhaImg from "../../assets/images/pedidoItemCaixinha.png"
import { styles } from "./style"

export const OrderScreen = () => {
    const navigation = useNavigation()
    const [summaryOpen, setSummaryOpen] = useState(true)

    return (
        <SafeAreaView style={styles.safeArea} edges={["top", "bottom"]}>
            <StatusBar style="dark" />

            <View style={styles.header}>
                <Pressable
                    style={styles.backButton}
                    onPress={() =>
                        navigation.canGoBack()
                            ? navigation.goBack()
                            : navigation.navigate("home")
                    }
                >
                    <Image source={backIcon} style={styles.backIcon} resizeMode="contain" />
                </Pressable>
                <Text style={styles.headerTitle}>Pedido #SF-4830</Text>
                <View style={styles.headerSpacer} />
            </View>

            <ScrollView
                style={styles.scroll}
                contentContainerStyle={styles.scrollContent}
                showsVerticalScrollIndicator={false}
            >
                <View style={styles.statusCard}>
                    <View style={styles.statusGlow} />
                    <Text style={styles.statusTitle}>
                        Seus doces saíram quentinhos{"\n"}para entrega!
                    </Text>
                    <Text style={styles.statusSubtitle}>
                        Embalado com todo cuidado para chegar impecável e fresquinho na sua mesa.
                    </Text>

                    <View style={styles.progressContainer}>
                        <View style={styles.progressTrack} />
                        <View style={styles.progressFill} />

                        <View style={styles.stepItem}>
                            <View style={styles.stepCircleDone}>
                                <Image source={checkIcon} style={styles.iconCheck} resizeMode="contain" />
                            </View>
                            <Text style={styles.stepLabelDone}>Confirmado</Text>
                        </View>

                        <View style={styles.stepItem}>
                            <View style={styles.stepCircleDone}>
                                <Image source={flameIcon} style={styles.iconFlame} resizeMode="contain" />
                            </View>
                            <Text style={styles.stepLabelDone}>Artesanal</Text>
                        </View>

                        <View style={styles.stepItem}>
                            <View style={styles.stepCircleActive}>
                                <Image source={motoIcon} style={styles.iconMoto} resizeMode="contain" />
                                <View style={styles.activePulseDot} />
                            </View>
                            <Text style={styles.stepLabelActive}>A Caminho</Text>
                        </View>

                        <View style={styles.stepItem}>
                            <View style={styles.stepCirclePending}>
                                <Image source={pinStepIcon} style={styles.iconPinStep} resizeMode="contain" />
                            </View>
                            <Text style={styles.stepLabelPending}>Chegada</Text>
                        </View>
                    </View>
                </View>

                <View style={styles.mapCard}>
                    <Image source={mapaImg} style={styles.mapImage} resizeMode="cover" />
                    <View style={styles.mapScrim} />
                    <Image source={routeLineImg} style={styles.routeOverlay} resizeMode="contain" />

                    <View style={styles.originMarker}>
                        <Image source={storeMapIcon} style={styles.originIcon} resizeMode="contain" />
                        <Text style={styles.originText}>Ateliê SolFiletti</Text>
                    </View>

                    <View style={styles.distancePill}>
                        <View style={styles.distanceDot} />
                        <Text style={styles.distanceText}>1,8 km de você</Text>
                    </View>

                    <View style={styles.courierMarker}>
                        <Image source={courierMapIcon} style={styles.courierMapIcon} resizeMode="contain" />
                        <Image source={courierDotImg} style={styles.courierMapDot} resizeMode="contain" />
                    </View>

                    <View style={styles.destMarker}>
                        <Image source={houseMapIcon} style={styles.destIcon} resizeMode="contain" />
                        <Text style={styles.destText}>Rua das Flores, 120</Text>
                    </View>

                    <Pressable style={styles.recenterButton}>
                        <Image source={recenterIcon} style={styles.recenterIcon} resizeMode="contain" />
                    </Pressable>
                </View>

                <View style={styles.courierCard}>
                    <View style={styles.courierAvatarWrap}>
                        <Image source={entregadorImg} style={styles.courierAvatar} resizeMode="cover" />
                        <View style={styles.onlineDot} />
                    </View>

                    <View style={styles.courierInfo}>
                        <View style={styles.courierNameRow}>
                            <Text style={styles.courierName}>Lucas Ribeiro</Text>
                            <Image source={verifiedIcon} style={styles.verifiedIcon} resizeMode="contain" />
                        </View>
                        <Text style={styles.courierVehicle} numberOfLines={2}>
                            Honda Biz Vermelha • Placa SOL-4A20
                        </Text>
                        <View style={styles.courierStatsRow}>
                            <Image source={starIcon} style={styles.starIcon} resizeMode="contain" />
                            <Text style={styles.courierRating}>4.9</Text>
                            <Text style={styles.statsDot}>•</Text>
                            <Text style={styles.courierDeliveries}>1.240 entregas</Text>
                        </View>
                    </View>

                    <View style={styles.contactButtons}>
                        <Pressable style={styles.callButton}>
                            <Image source={phoneIcon} style={styles.phoneIcon} resizeMode="contain" />
                        </Pressable>
                        <Pressable style={styles.chatButton}>
                            <Image source={chatIcon} style={styles.chatIcon} resizeMode="contain" />
                            <View style={styles.chatDot} />
                        </Pressable>
                    </View>
                </View>

                <View style={styles.pinCard}>
                    <View style={styles.pinLeft}>
                        <View style={styles.pinIconCircle}>
                            <Image source={pinCodeIcon} style={styles.pinCodeIcon} resizeMode="contain" />
                        </View>
                        <View style={styles.pinTextBlock}>
                            <Text style={styles.pinEyebrow}>CÓDIGO DE ENTREGA</Text>
                            <Text style={styles.pinSubtitle}>
                                Informe ao entregador na chegada
                            </Text>
                        </View>
                    </View>
                    <View style={styles.pinCodeBox}>
                        <Text style={styles.pinCodeText}>4829</Text>
                    </View>
                </View>

                <View style={styles.addressCard}>
                    <View style={styles.addressIconCircle}>
                        <Image source={addressPinIcon} style={styles.addressPinIcon} resizeMode="contain" />
                    </View>
                    <View style={styles.addressBody}>
                        <View style={styles.addressHeaderRow}>
                            <Text style={styles.addressTitle}>Endereço de Entrega</Text>
                            <View style={styles.casaPill}>
                                <Text style={styles.casaPillText}>Casa</Text>
                            </View>
                        </View>
                        <Text style={styles.addressLine}>Rua das Flores, 120 - Apto 42</Text>
                        <Text style={styles.addressNeighborhood}>Bela Vista • São Paulo - SP</Text>
                        <View style={styles.noteBox}>
                            <Image source={infoIcon} style={styles.infoIcon} resizeMode="contain" />
                            <Text style={styles.noteText} numberOfLines={1}>
                                Interfone 42 (Deixar na portaria com Seu José)
                            </Text>
                        </View>
                    </View>
                </View>

                <View style={styles.summaryCard}>
                    <Pressable
                        style={styles.summaryHeader}
                        onPress={() => setSummaryOpen((prev) => !prev)}
                    >
                        <View style={styles.summaryLeft}>
                            <View style={styles.summaryIconCircle}>
                                <Image source={bagSummaryIcon} style={styles.bagSummaryIcon} resizeMode="contain" />
                            </View>
                            <View>
                                <Text style={styles.summaryTitle}>Resumo da Sacola</Text>
                                <Text style={styles.summarySubtitle}>3 itens artesanais • R$ 74,80</Text>
                            </View>
                        </View>
                        <Image
                            source={chevronDownIcon}
                            style={[
                                styles.chevronSummary,
                                !summaryOpen ? styles.chevronCollapsed : null,
                            ]}
                            resizeMode="contain"
                        />
                    </Pressable>

                    {summaryOpen ? (
                        <View style={styles.summaryBody}>
                            <View style={styles.orderItemRow}>
                                <View style={styles.orderItemLeft}>
                                    <Image source={itemPaoDeMelImg} style={styles.orderItemImg} resizeMode="cover" />
                                    <View style={styles.orderItemText}>
                                        <Text style={styles.orderItemName} numberOfLines={1}>
                                            2x Pão de Mel Tradicional
                                        </Text>
                                        <Text style={styles.orderItemDesc} numberOfLines={1}>
                                            Recheio Doce de Leite Viçosa
                                        </Text>
                                    </View>
                                </View>
                                <Text style={styles.orderItemPrice}>R$ 29,80</Text>
                            </View>

                            <View style={styles.orderItemRow}>
                                <View style={styles.orderItemLeft}>
                                    <Image source={itemConeFerreroImg} style={styles.orderItemImg} resizeMode="cover" />
                                    <View style={styles.orderItemText}>
                                        <Text style={styles.orderItemName} numberOfLines={1}>
                                            1x Cone Trufado Ferrero
                                        </Text>
                                        <Text style={styles.orderItemDesc} numberOfLines={1}>
                                            Crocante com Avelãs Selecionadas
                                        </Text>
                                    </View>
                                </View>
                                <Text style={styles.orderItemPrice}>R$ 22,00</Text>
                            </View>

                            <View style={styles.orderItemRow}>
                                <View style={styles.orderItemLeft}>
                                    <Image source={itemCaixinhaImg} style={styles.orderItemImg} resizeMode="cover" />
                                    <View style={styles.orderItemText}>
                                        <Text style={styles.orderItemName} numberOfLines={1}>
                                            1x Caixinha Presente SolFiletti
                                        </Text>
                                        <Text style={styles.orderItemDesc} numberOfLines={1}>
                                            Com laço de cetim âmbar e cartão
                                        </Text>
                                    </View>
                                </View>
                                <Text style={styles.orderItemPrice}>R$ 15,00</Text>
                            </View>

                            <View style={styles.totalsBox}>
                                <View style={styles.totalRow}>
                                    <Text style={styles.totalLabel}>Subtotal</Text>
                                    <Text style={styles.totalValue}>R$ 66,80</Text>
                                </View>
                                <View style={styles.totalRow}>
                                    <Text style={styles.totalLabel}>Taxa de Entrega Express</Text>
                                    <Text style={styles.totalValue}>R$ 8,00</Text>
                                </View>
                                <View style={[styles.totalRow, styles.totalPaidRow]}>
                                    <Text style={styles.totalPaidLabel}>Total Pago (PIX)</Text>
                                    <Text style={styles.totalPaidValue}>R$ 74,80</Text>
                                </View>
                            </View>
                        </View>
                    ) : null}
                </View>

                <Pressable
                    style={styles.helpButton}
                    onPress={() => navigation.navigate("profile")}
                >
                    <Image source={helpIcon} style={styles.helpIcon} resizeMode="contain" />
                    <Text style={styles.helpText}>Precisa de ajuda com o pedido?</Text>
                </Pressable>

                <View style={styles.linksRow}>
                    <Pressable style={styles.linkAction}>
                        <Image source={receiptIcon} style={styles.linkIcon} resizeMode="contain" />
                        <Text style={styles.linkActionText}>Ver Recibo Fiscal</Text>
                    </Pressable>
                    <Text style={styles.statsDot}>•</Text>
                    <Pressable style={styles.linkAction}>
                        <Image source={shareIcon} style={styles.linkIcon} resizeMode="contain" />
                        <Text style={styles.linkActionText}>Compartilhar Trajeto</Text>
                    </Pressable>
                </View>

                <View style={styles.footerLove}>
                    <Text style={styles.footerLoveTitle}>
                        Feito à mão com afeto pela Confeiteira Sol
                    </Text>
                    <Text style={styles.footerLoveSubtitle}>
                        Obrigado por apoiar a doçura do nosso ateliê familiar.
                    </Text>
                </View>
            </ScrollView>

            <BottomNav activeTab="order" />
        </SafeAreaView>
    )
}
