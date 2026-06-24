import { Ionicons } from "@expo/vector-icons";
import { ScrollView, Text, View } from "react-native";
import { AvatarRing } from "@/components/AvatarRing";
import { GlassCard } from "@/components/GlassCard";
import { GradientScreen } from "@/components/GradientScreen";

const profileFields = [
  ["Username", "@sarahspeaks"],
  ["Country", "United States"],
  ["Native language", "English"],
  ["Learning language", "English"],
  ["English level", "Advanced"],
  ["Interests", "Travel, Careers, Movies"]
] as const;

const badges = ["First Call", "7 Day Streak", "IELTS Warrior"];

export default function ProfileScreen() {
  return (
    <GradientScreen>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 32 }}>
        <View className="mt-6 items-center">
          <AvatarRing name="Sarah" size={154} />
          <Text className="mt-5 text-3xl font-black text-white">Sarah</Text>
          <Text className="mt-1 text-base text-slate-300">Practice partner and career learner</Text>
        </View>

        <GlassCard className="mt-7 p-5">
          <Text className="text-lg font-black text-white">Profile</Text>
          <View className="mt-4 gap-4">
            {profileFields.map(([label, value]) => (
              <View key={label} className="flex-row justify-between gap-4">
                <Text className="text-sm text-slate-400">{label}</Text>
                <Text className="max-w-[190px] text-right text-sm font-bold text-white">{value}</Text>
              </View>
            ))}
          </View>
        </GlassCard>

        <GlassCard className="mt-5 p-5">
          <View className="flex-row items-center justify-between">
            <View>
              <Text className="text-lg font-black text-white">Premium Plus</Text>
              <Text className="mt-1 text-sm text-slate-300">AI coach and unlimited history active</Text>
            </View>
            <Ionicons name="sparkles" size={28} color="#FACC15" />
          </View>
        </GlassCard>

        <GlassCard className="mt-5 p-5">
          <Text className="text-lg font-black text-white">Badges</Text>
          <View className="mt-4 flex-row flex-wrap gap-2">
            {badges.map((badge) => (
              <View key={badge} className="rounded-full bg-violet-500/20 px-4 py-2">
                <Text className="text-sm font-bold text-violet-200">{badge}</Text>
              </View>
            ))}
          </View>
        </GlassCard>
      </ScrollView>
    </GradientScreen>
  );
}

