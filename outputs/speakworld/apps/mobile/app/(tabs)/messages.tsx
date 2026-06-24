import { Ionicons } from "@expo/vector-icons";
import { Pressable, ScrollView, Text, View } from "react-native";
import { GlassCard } from "@/components/GlassCard";
import { GradientScreen } from "@/components/GradientScreen";

const requests = [
  ["Amara", "Intermediate", "Travel"],
  ["Rohit", "Advanced", "Career"]
] as const;

const chats = [
  ["Sarah", "Great call today. Same time tomorrow?", "2m"],
  ["Kenji", "I sent a voice note for pronunciation.", "18m"],
  ["Maria", "Can we practice interview answers?", "1h"]
] as const;

export default function MessagesScreen() {
  return (
    <GradientScreen>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 32 }}>
        <View className="mt-4 flex-row items-center justify-between">
          <View>
            <Text className="text-3xl font-black text-white">Messages</Text>
            <Text className="mt-2 text-base text-slate-300">Friends, requests, and practice follow-ups.</Text>
          </View>
          <Pressable className="h-12 w-12 items-center justify-center rounded-full bg-violet-600">
            <Ionicons name="search" size={23} color="#FFFFFF" />
          </Pressable>
        </View>

        <GlassCard className="mt-7 p-5">
          <View className="mb-4 flex-row items-center justify-between">
            <Text className="text-lg font-black text-white">Friend Requests</Text>
            <Text className="font-bold text-violet-300">View all</Text>
          </View>
          <View className="gap-3">
            {requests.map(([name, level, goal]) => (
              <View key={name} className="flex-row items-center justify-between">
                <View className="flex-row items-center gap-3">
                  <View className="h-12 w-12 items-center justify-center rounded-full bg-violet-500/25">
                    <Text className="text-lg font-black text-white">{name.slice(0, 1)}</Text>
                  </View>
                  <View>
                    <Text className="font-black text-white">{name}</Text>
                    <Text className="mt-1 text-xs text-slate-300">{level} - {goal}</Text>
                  </View>
                </View>
                <View className="flex-row gap-2">
                  <Pressable className="h-10 w-10 items-center justify-center rounded-full bg-white/10">
                    <Ionicons name="close" size={18} color="#CBD5E1" />
                  </Pressable>
                  <Pressable className="h-10 w-10 items-center justify-center rounded-full bg-green-500">
                    <Ionicons name="checkmark" size={18} color="#FFFFFF" />
                  </Pressable>
                </View>
              </View>
            ))}
          </View>
        </GlassCard>

        <View className="mt-5 gap-3">
          {chats.map(([name, message, time]) => (
            <GlassCard key={name} className="p-4">
              <View className="flex-row items-center gap-4">
                <View className="h-14 w-14 items-center justify-center rounded-full bg-slate-700">
                  <Text className="text-xl font-black text-white">{name.slice(0, 1)}</Text>
                </View>
                <View className="flex-1">
                  <View className="flex-row justify-between">
                    <Text className="font-black text-white">{name}</Text>
                    <Text className="text-xs text-slate-400">{time}</Text>
                  </View>
                  <Text numberOfLines={1} className="mt-1 text-sm text-slate-300">{message}</Text>
                </View>
                <Ionicons name="chevron-forward" size={20} color="#64748B" />
              </View>
            </GlassCard>
          ))}
        </View>
      </ScrollView>
    </GradientScreen>
  );
}

