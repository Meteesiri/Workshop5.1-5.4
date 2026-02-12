import React from "react";
import { Text, TouchableOpacity, View } from "react-native";

interface CheckboxProps {
  label: string;
  checked: boolean;
  onPress: () => void;
  error?: string;
  touched?: boolean;
}

export default function Checkbox({
  label,
  checked,
  onPress,
  error,
  touched,
}: CheckboxProps) {
  const hasError = touched && error;

  return (
    <View className="mb-4">
      <TouchableOpacity 
        className="flex-row items-center space-x-3" 
        onPress={onPress}
      >
      
        <View
          className={`w-6 h-6 border-2 rounded justify-center items-center ${
            checked ? "bg-blue-600 border-blue-600" : "bg-white border-gray-400"
          }`}
        >
          {checked && <Text className="text-white font-bold">✓</Text>}
        </View>
        <Text className="text-gray-700 text-base ml-2">{label}</Text>
      </TouchableOpacity>
      
    
      {hasError && (
        <Text className="text-red-500 text-sm mt-1 ml-8">{error}</Text>
      )}
    </View>
  );
}