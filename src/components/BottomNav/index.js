import { Image, Pressable, Text, View } from "react-native"
import { useNavigation } from "@react-navigation/native"
import homeIcon from "../../assets/images/icons/defbad71cb5781f3.png"
import menuIcon from "../../assets/images/icons/dd657f0a243d52e5.png"
import orderIcon from "../../assets/images/icons/93af6cb5a8b6e590.png"
import profileIcon from "../../assets/images/icons/b7f2923a2b4f4bed.png"
import { styles } from "./style"

const TABS = [
    { key: "home", label: "Início", icon: homeIcon, width: 20, height: 18 },
    { key: "menu", label: "Cardápio", icon: menuIcon, width: 22, height: 14 },
    { key: "order", label: "Pedidos", icon: orderIcon, width: 18, height: 20 },
    { key: "profile", label: "Perfil", icon: profileIcon, width: 20, height: 20 },
]

export const BottomNav = ({ activeTab = "home" }) => {
    const navigation = useNavigation()

    return (
        <View style={styles.navContainer}>
            {TABS.map((tab) => {
                const isActive = activeTab === tab.key
                return (
                    <Pressable
                        key={tab.key}
                        style={[styles.navItem, isActive ? styles.navItemActive : null]}
                        onPress={() => navigation.navigate(tab.key)}
                    >
                        <Image
                            source={tab.icon}
                            style={{ width: tab.width, height: tab.height }}
                            resizeMode="contain"
                        />
                        <Text style={styles.navLabel}>{tab.label}</Text>
                    </Pressable>
                )
            })}
        </View>
    )
}
