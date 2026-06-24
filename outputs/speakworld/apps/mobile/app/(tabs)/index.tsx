import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { Pressable, ScrollView, Text, View } from "react-native";
import { AvatarRing } from "@/components/AvatarRing";
import { GlassCard } from "@/components/GlassCard";
import { GradientScreen } from "@/components/GradientScreen";
import { PrimaryButton } from "@/components/PrimaryButton";
import { topics, useAppStore } from "@/features/useAppStore";

export default function MatchingScreen() {
  const router = useRouter();
  const { genderPreference, selectedTopic, setGenderPreference, setSelectedTopic, isSearching, startSearching, stopSearching } = useAppStore();

  return (
    <GradientScreen>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 32 }}>
        <View className="mt-3 flex-row items-center justify-between">
          <Text className="text-2xl font-black text-white">
            Find Your <Text className="text-violet-300">Speaking Partner</Text>
          </Text>
          <Ionicons name="trophy" size={25} color="#FACC15" />
        </View>

        <View className="mt-8 flex-row gap-2">
          {(["male", "female", "both"] as const).map((preference) => (
            <Pressable
              key={preference}
              onPress={() => setGenderPreference(preference)}
              className={`flex-1 rounded-2xl px-3 py-4 ${genderPreference === preference ? "bg-violet-600" : "bg-white/5"}`}
            >
              <Text className="text-center font-semibold capitalize text-white">{preference}</Text>
            </Pressable>
          ))}
          <Pressable className="h-14 w-14 items-center justify-center rounded-2xl bg-white/5">
            <Ionicons name="options" size={22} color="#FFFFFF" />
          </Pressable>
        </View>

        <View className="mt-9 items-center">
          <View className="absolute top-4 h-72 w-72 rounded-full border border-white/5" />
          <View className="absolute top-10 h-56 w-56 rounded-full border border-white/10" />
          <AvatarRing name="Sarah" />
          <Text className="mt-7 text-xl font-black text-white">{isSearching ? "Searching for partners..." : "Ready to match"}</Text>
          <Text className="mt-2 text-base text-slate-300">{isSearching ? "Please wait a moment" : selectedTopic.subtitle}</Text>
        </View>

        <View className="mt-7 px-10">
          {isSearching ? (
            <PrimaryButton label="Stop Searching" danger onPress={stopSearching} />
          ) : (
            <PrimaryButton
              label="Start Speaking"
              onPress={() => {
                startSearching();
                router.push("/(tabs)/call");
              }}
            />
          )}
        </View>

        <GlassCard className="mt-8 p-5">
          <View className="mb-4 flex-row items-center justify-between">
            <Text className="text-base font-black text-white">Choose Topic <Text className="font-normal text-slate-300">(Optional)</Text></Text>
            <Text className="font-semibold text-violet-300">See all</Text>
          </View>
          <View className="flex-row gap-3">
            {topics.map((topic) => (
              <Pressable
                key={topic.id}
                onPress={() => setSelectedTopic(topic)}
                className={`min-h-24 flex-1 justify-between rounded-2xl p-3 ${selectedTopic.id === topic.id ? "bg-violet-600/80" : "bg-slate-900/60"}`}
              >
                <Ionicons name={topic.id === "tech" ? "rocket" : topic.id === "career" ? "briefcase" : topic.id === "travel" ? "earth" : "hand-left"} size={24} color="#FFFFFF" />
                <Text className="text-xs font-bold text-white">{topic.label}</Text>
              </Pressable>
            ))}
          </View>
        </GlassCard>

        <GlassCard className="mt-4 p-5">
          <View className="flex-row items-center justify-between">
            <View className="flex-row items-center gap-3">
              <Ionicons name="time" size={22} color="#CBD5E1" />
              <View>
                <Text className="font-black text-white">Call Preference</Text>
                <Text className="mt-1 text-xs text-slate-300">You can change it anytime</Text>
              </View>
            </View>
            <Text className="rounded-full bg-white/10 px-3 py-2 text-xs font-bold text-white">10 Minutes</Text>
          </View>
        </GlassCard>
      </ScrollView>
    </GradientScreen>
  );
}
