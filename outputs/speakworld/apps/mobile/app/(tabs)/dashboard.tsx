import { Ionicons } from "@expo/vector-icons";
import { ScrollView, Text, View } from "react-native";
import { GlassCard } from "@/components/GlassCard";
import { GradientScreen } from "@/components/GradientScreen";

const stats = [
  ["Total Calls", "42", "call"],
  ["Minutes", "684", "time"],
  ["XP Earned", "8,420", "flash"],
  ["Streak", "7 days", "flame"]
] as const;

const scores = [
  ["Fluency", 82],
  ["Grammar", 76],
  ["Vocabulary", 88],
  ["Pronunciation", 74],
  ["Confidence", 81]
] as const;

export default function DashboardScreen() {
  return (
    <GradientScreen>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 32 }}>
        <Text className="mt-4 text-3xl font-black text-white">Your Progress</Text>
        <Text className="mt-2 text-base text-slate-300">A focused view of speaking growth and practice consistency.</Text>

        <View className="mt-6 flex-row flex-wrap gap-3">
          {stats.map(([label, value, icon]) => (
            <GlassCard key={label} className="w-[48%] p-4">
              <Ionicons name={icon} size={24} color="#A78BFA" />
              <Text className="mt-5 text-2xl font-black text-white">{value}</Text>
              <Text className="mt-1 text-sm text-slate-300">{label}</Text>
            </GlassCard>
          ))}
        </View>

        <GlassCard className="mt-5 p-5">
          <Text className="text-xl font-black text-white">AI Speaking Feedback</Text>
          <View className="mt-5 gap-4">
            {scores.map(([label, value]) => (
              <View key={label}>
                <View className="mb-2 flex-row justify-between">
                  <Text className="font-semibold text-white">{label}</Text>
                  <Text className="font-bold text-violet-300">{value}</Text>
                </View>
                <View className="h-3 overflow-hidden rounded-full bg-white/10">
                  <View className="h-full rounded-full bg-violet-500" style={{ width: `${value}%` }} />
                </View>
              </View>
            ))}
          </View>
        </GlassCard>

        <GlassCard className="mt-5 p-5">
          <View className="flex-row items-center justify-between">
            <View>
              <Text className="text-lg font-black text-white">Level 3 Speaker</Text>
              <Text className="mt-1 text-sm text-slate-300">580 XP to Communicator</Text>
            </View>
            <View className="h-14 w-14 items-center justify-center rounded-2xl bg-yellow-400/15">
              <Ionicons name="trophy" size={28} color="#FACC15" />
            </View>
          </View>
        </GlassCard>
      </ScrollView>
    </GradientScreen>
  );
}

