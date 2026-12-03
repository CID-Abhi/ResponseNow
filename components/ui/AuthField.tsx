import { forestTheme } from "@/constants/theme";
import { Ionicons } from "@expo/vector-icons";
import React from "react";
import {
  Text,
  TextInput,
  TextInputProps,
  TouchableOpacity,
  View,
  ViewStyle,
} from "react-native";

type Props = TextInputProps & {
  label: string;
  leftIcon?: keyof typeof Ionicons.glyphMap;
  rightIcon?: keyof typeof Ionicons.glyphMap;
  onRightIconPress?: () => void;
  containerStyle?: ViewStyle;
};

export default function AuthField({
  label,
  leftIcon,
  rightIcon,
  onRightIconPress,
  containerStyle,
  ...props
}: Props) {
  return (
    <View style={[{ marginBottom: 16 }, containerStyle]}>
      <Text
        style={{
          marginBottom: 8,
          color: forestTheme.text,
          fontSize: 14,
          fontWeight: "700",
        }}
      >
        {label}
      </Text>

      <View
        style={{
          flexDirection: "row",
          alignItems: "center",
          height: 54,
          borderWidth: 1,
          borderColor: forestTheme.border,
          borderRadius: 18,
          paddingHorizontal: 14,
          backgroundColor: forestTheme.white,
        }}
      >
        {leftIcon ? (
          <Ionicons
            name={leftIcon}
            size={20}
            color={forestTheme.textLight}
            style={{ marginRight: 10 }}
          />
        ) : null}

        <TextInput
          placeholderTextColor={forestTheme.textLight}
          style={{
            flex: 1,
            color: forestTheme.text,
            fontSize: 15,
          }}
          {...props}
        />

        {rightIcon ? (
          <TouchableOpacity onPress={onRightIconPress} activeOpacity={0.7}>
            <Ionicons name={rightIcon} size={20} color={forestTheme.textLight} />
          </TouchableOpacity>
        ) : null}
      </View>
    </View>
  );
}