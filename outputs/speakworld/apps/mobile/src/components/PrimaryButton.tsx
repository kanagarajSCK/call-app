import { LinearGradient } from "expo-linear-gradient";
import { Pressable, Text } from "react-native";

type PrimaryButtonProps = {
  label: string;
  onPress?: () => void;
  danger?: boolean;
};

export function PrimaryButton({ label, onPress, danger }: PrimaryButtonProps) {
  return (
    <Pressable onPress={onPress} className="overflow-hidden rounded-full">
      <LinearGradient
        colors={danger ? ["#FB7185", "#E11D48"] : ["#A78BFA", "#7C3AED"]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        className="items-center justify-center px-6 py-4"
      >
        <Text className="text-base font-bold text-white">{label}</Text>
      </LinearGradient>
    </Pressable>
  );
}

