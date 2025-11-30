import React from "react";
import { ScrollView, ViewStyle } from "react-native";

export const QNView: React.FC<{ children: React.ReactNode, style?: ViewStyle }> = ({
  children,
  style,
}) => {
  return <ScrollView style={style} contentInsetAdjustmentBehavior="automatic">{children}</ScrollView>;
};
