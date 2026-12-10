import { NavigationContainer } from "@react-navigation/native"
import { createNativeStackNavigator } from "@react-navigation/native-stack"
import { StartScreen } from "../screens/StartScreen"
import { HomeScreen } from "../screens/HomeScreen"
import { MenuScreen } from "../screens/MenuScreen"
import { OrderScreen } from "../screens/OrderScreen"
import { ProfileScreen } from "../screens/ProfileScreen"

export const AppRouter = () => {
    const Stack = createNativeStackNavigator()

    return (
        <NavigationContainer>
            <Stack.Navigator initialRouteName="start" screenOptions={{ headerShown: false }}>
                <Stack.Screen name="start" component={StartScreen} />
                <Stack.Screen name="home" component={HomeScreen} />
                <Stack.Screen name="menu" component={MenuScreen} />
                <Stack.Screen name="order" component={OrderScreen} />
                <Stack.Screen name="profile" component={ProfileScreen} />
            </Stack.Navigator>
        </NavigationContainer>
    )
}
