import { LinearGradient } from "expo-linear-gradient";
import { Text, View } from "react-native";

type AvatarRingProps = {
  name: string;
  size?: number;
};

export function AvatarRing({ name, size = 168 }: AvatarRingProps) {
  return (
    <LinearGradient
      colors={["#312E81", "#7C3AED", "#A78BFA"]}
      className="items-center justify-center rounded-full p-2"
      style={{ width: size, height: size, borderRadius: size / 2 }}
    >
      <View
        className="items-center justify-center rounded-full bg-slate-300"
        style={{ width: size - 18, height: size - 18, borderRadius: (size - 18) / 2 }}
      >
        <Text className="text-5xl font-black text-slate-800">{name.slice(0, 1)}</Text>
      </View>
    </LinearGradient>
  );
}

