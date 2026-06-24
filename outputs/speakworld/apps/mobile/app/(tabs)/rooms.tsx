import { Ionicons } from "@expo/vector-icons";
import { Pressable, ScrollView, Text, View } from "react-native";
import { GlassCard } from "@/components/GlassCard";
import { GradientScreen } from "@/components/GradientScreen";

const rooms = [
  ["IELTS Speaking", "128 learners", "school"],
  ["TOEFL Practice", "76 learners", "library"],
  ["Interview Room", "94 learners", "briefcase"],
  ["Technology Talk", "51 learners", "hardware-chip"],
  ["Travel Stories", "63 learners", "earth"]
] as const;

export default function RoomsScreen() {
  return (
    <GradientScreen>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 32 }}>
        <View className="mt-4 flex-row items-center justify-between">
          <View>
            <Text className="text-3xl font-black text-white">Speaking Rooms</Text>
            <Text className="mt-2 text-base text-slate-300">Join public practice rooms by goal.</Text>
          </View>
          <Pressable className="h-12 w-12 items-center justify-center rounded-full bg-violet-600">
            <Ionicons name="add" size={26} color="#FFFFFF" />
          </Pressable>
        </View>

        <View className="mt-7 gap-4">
          {rooms.map(([name, learners, icon]) => (
            <GlassCard key={name} className="p-5">
              <View className="flex-row items-center justify-between">
                <View className="flex-row items-center gap-4">
                  <View className="h-14 w-14 items-center justify-center rounded-2xl bg-violet-500/20">
                    <Ionicons name={icon} size={26} color="#A78BFA" />
                  </View>
                  <View>
                    <Text className="text-lg font-black text-white">{name}</Text>
                    <Text className="mt-1 text-sm text-slate-300">{learners}</Text>
                  </View>
                </View>
                <Pressable className="rounded-full bg-white px-4 py-2">
                  <Text className="font-black text-slate-950">Join</Text>
                </Pressable>
              </View>
            </GlassCard>
          ))}
        </View>

        <GlassCard className="mt-5 p-5">
          <Text className="text-lg font-black text-white">Room Controls</Text>
          <View className="mt-4 flex-row justify-between">
            {[
              ["hand-left", "Raise hand"],
              ["mic", "Speaker"],
              ["ear", "Listener"]
            ].map(([icon, label]) => (
              <View key={label} className="items-center gap-2">
                <View className="h-14 w-14 items-center justify-center rounded-full bg-white/10">
                  <Ionicons name={icon as keyof typeof Ionicons.glyphMap} size={24} color="#FFFFFF" />
                </View>
                <Text className="text-xs font-semibold text-slate-200">{label}</Text>
              </View>
            ))}
          </View>
        </GlassCard>
      </ScrollView>
    </GradientScreen>
  );
}

