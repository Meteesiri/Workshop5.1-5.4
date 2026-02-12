import React from "react";
import { Text, TouchableOpacity, View } from "react-native";

interface GenderSelectorProps {
  value: string;
  onChange: (value: string) => void;
  error?: string;
  touched?: boolean;
}

const options = ["ชาย", "หญิง", "ไม่ระบุ"];

export default function GenderSelector({
  value,
  onChange,
  error,
  touched,
}: GenderSelectorProps) {
  return (
    <View className="mb-4">
      <Text className="text-gray-700 font-semibold mb-2 text-base">เพศ</Text>
      <View className="flex-row space-x-4 gap-2">
        {options.map((option) => (
          <TouchableOpacity
            key={option}
            onPress={() => onChange(option)}
            className={`flex-row items-center px-4 py-2 rounded-full border ${
              value === option
                ? "bg-blue-100 border-blue-600"
                : "bg-white border-gray-300"
            }`}
          >
            <View
              className={`w-4 h-4 rounded-full border mr-2 ${
                value === option ? "border-blue-600 bg-blue-600" : "border-gray-400"
              }`}
            />
            <Text
              className={`${
                value === option ? "text-blue-700 font-bold" : "text-gray-600"
              }`}
            >
              {option}
            </Text>
          </TouchableOpacity>
        ))}
      </View>
      {touched && error && (
        <Text className="text-red-500 text-sm mt-1">{error}</Text>
      )}
    </View>
  );
}