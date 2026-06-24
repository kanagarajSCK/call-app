import { LinearGradient } from "expo-linear-gradient";
import { PropsWithChildren } from "react";
import { View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export function GradientScreen({ children }: PropsWithChildren) {
  return (
    <LinearGradient
      colors={["#020617", "#0F172A", "#111827"]}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      className="flex-1"
    >
      <SafeAreaView className="flex-1">
        <View className="flex-1 px-5">{children}</View>
      </SafeAreaView>
    </LinearGradient>
  );
}

