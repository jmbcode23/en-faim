import { Slot } from "expo-router";
import { Text } from 'react-native';
import { SafeAreaView } from "react-native-safe-area-context";
// import useAuthStore from "@/store/auth.store";

export default function AuthLayout() {
    // const { isAuthenticated } = useAuthStore();

    // if (isAuthenticated) return <Redirect href="/" />

    return (
        <SafeAreaView>
            <Text>Auth Layout</Text>
            <Slot />
        </SafeAreaView>
    )
}