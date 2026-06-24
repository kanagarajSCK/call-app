import { BlurView } from "expo-blur";
import { PropsWithChildren } from "react";
import { ViewStyle } from "react-native";

type GlassCardProps = PropsWithChildren<{
  className?: string;
  style?: ViewStyle;
}>;

export function GlassCard({ children, className = "", style }: GlassCardProps) {
  return (
    <BlurView
      intensity={24}
      tint="dark"
      className={`overflow-hidden rounded-3xl border border-white/10 bg-white/5 ${className}`}
      style={style}
    >
      {children}
    </BlurView>
  );
}

