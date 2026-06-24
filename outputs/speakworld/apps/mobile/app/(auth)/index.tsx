import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { LinearGradient } from "expo-linear-gradient";
import { Pressable, Text, View } from "react-native";
import { GradientScreen } from "@/components/GradientScreen";
import { GlassCard } from "@/components/GlassCard";

const benefits = [
  ["person", "Talk with real people", "Practice English in real time"],
  ["flame", "Improve your fluency", "Get better with every call"],
  ["shield-checkmark", "Safe and secure", "We keep your experience safe"]
] as const;

export default function OnboardingScreen() {
  const router = useRouter();

  return (
    <GradientScreen>
      <View className="flex-1 justify-between py-5">
        <View>
          <Text className="mt-12 text-4xl font-black leading-tight text-white">
            Speak English{"\n"}
            <Text className="text-violet-400">Connect World</Text>
          </Text>
          <Text className="mt-5 max-w-[260px] text-base leading-6 text-slate-200">
            Real people, real conversations, real progress.
          </Text>
        </View>

        <View className="items-center">
          <LinearGradient
            colors={["rgba(124,58,237,0.15)", "rgba(34,197,94,0.08)"]}
            className="h-64 w-full items-center justify-end overflow-hidden rounded-[36px] border border-white/10"
          >
            <View className="absolute top-8 h-36 w-36 rounded-full border border-violet-300/30" />
            <View className="absolute top-14 h-48 w-48 rounded-full bg-violet-500/10" />
            <View className="flex-row items-end gap-4 pb-3">
              <View className="h-36 w-28 items-center justify-center rounded-t-full bg-violet-600">
                <Text className="text-5xl">A</Text>
              </View>
              <View className="h-32 w-28 items-center justify-center rounded-t-full bg-fuchsia-500">
                <Text className="text-5xl">S</Text>
              </View>
            </View>
          </LinearGradient>
        </View>

        <View className="gap-4">
          {benefits.map(([icon, title, body]) => (
            <View key={title} className="flex-row items-center gap-4">
              <View className="h-12 w-12 items-center justify-center rounded-2xl bg-violet-500/20">
                <Ionicons name={icon} color="#A78BFA" size={23} />
              </View>
              <View>
                <Text className="text-base font-bold text-white">{title}</Text>
                <Text className="mt-1 text-sm text-slate-300">{body}</Text>
              </View>
            </View>
          ))}
        </View>

        <View className="gap-3">
          <Pressable onPress={() => router.replace("/(tabs)")}>
            <GlassCard className="items-center rounded-full bg-white px-6 py-4">
              <Text className="text-base font-bold text-slate-950">Continue with Google</Text>
            </GlassCard>
          </Pressable>
          <Pressable onPress={() => router.replace("/(tabs)")}>
            <GlassCard className="items-center rounded-full px-6 py-4">
              <Text className="text-base font-bold text-white">Continue with Phone</Text>
            </GlassCard>
          </Pressable>
          <Text className="pt-3 text-center text-sm text-slate-300">
            Already have an account? <Text className="font-bold text-violet-300">Login</Text>
          </Text>
        </View>
      </View>
    </GradientScreen>
  );
}
