import { Ionicons } from "@expo/vector-icons";
import { useEffect } from "react";
import { Pressable, Text, View } from "react-native";
import { AvatarRing } from "@/components/AvatarRing";
import { GlassCard } from "@/components/GlassCard";
import { GradientScreen } from "@/components/GradientScreen";
import { useAppStore } from "@/features/useAppStore";

function formatSeconds(total: number) {
  const minutes = Math.floor(total / 60).toString().padStart(2, "0");
  const seconds = (total % 60).toString().padStart(2, "0");
  return `${minutes}:${seconds}`;
}

export default function CallScreen() {
  const { selectedTopic, callSeconds, tickCall } = useAppStore();

  useEffect(() => {
    const interval = setInterval(tickCall, 1000);
    return () => clearInterval(interval);
  }, [tickCall]);

  return (
    <GradientScreen>
      <View className="flex-1 justify-between py-5">
        <View className="flex-row items-center justify-between">
          <GlassCard className="rounded-full px-4 py-2">
            <View className="flex-row items-center gap-2">
              <Ionicons name="shield-checkmark" size={16} color="#22C55E" />
              <Text className="font-bold text-white">Secure Call</Text>
            </View>
          </GlassCard>
          <Pressable className="h-11 w-11 items-center justify-center rounded-full bg-red-500/10">
            <Ionicons name="alert" size={20} color="#EF4444" />
          </Pressable>
        </View>

        <View className="items-center">
          <AvatarRing name="Sarah" size={220} />
          <Text className="mt-7 text-3xl font-black text-white">Sarah</Text>
          <Text className="mt-1 text-lg text-slate-200">United States</Text>
          <View className="mt-8 flex-row items-center gap-2">
            <Ionicons name="cellular" size={23} color="#22C55E" />
            <Text className="text-2xl font-semibold text-white">{formatSeconds(callSeconds)}</Text>
          </View>
        </View>

        <GlassCard className="p-5">
          <View className="flex-row gap-4">
            <View className="h-12 w-12 items-center justify-center rounded-2xl bg-violet-500/20">
              <Ionicons name="earth" size={25} color="#A78BFA" />
            </View>
            <View className="flex-1">
              <Text className="text-sm font-bold text-slate-300">Today's Topic</Text>
              <Text className="mt-2 text-lg font-black text-white">{selectedTopic.label}</Text>
              <Text className="mt-1 text-sm leading-5 text-slate-300">Talk naturally and ask two follow-up questions.</Text>
            </View>
          </View>
        </GlassCard>

        <View className="items-center">
          <View className="mb-10 flex-row items-center justify-between gap-8">
            {[
              ["mic-off", "Mute"],
              ["volume-high", "Speaker"],
              ["notifications-outline", "Report"]
            ].map(([icon, label]) => (
              <View key={label} className="items-center gap-3">
                <Pressable className={`h-16 w-16 items-center justify-center rounded-full ${label === "Speaker" ? "bg-white" : "bg-white/10"}`}>
                  <Ionicons name={icon as keyof typeof Ionicons.glyphMap} size={28} color={label === "Speaker" ? "#0F172A" : "#FFFFFF"} />
                </Pressable>
                <Text className="font-semibold text-white">{label}</Text>
              </View>
            ))}
          </View>
          <Pressable className="h-24 w-24 items-center justify-center rounded-full bg-red-500">
            <Ionicons name="call" size={36} color="#FFFFFF" />
          </Pressable>
          <Text className="mt-4 text-base font-bold text-white">End Call</Text>
        </View>
      </View>
    </GradientScreen>
  );
}
