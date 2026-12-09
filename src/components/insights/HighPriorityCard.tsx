import { Text, View } from "react-native";

const HighPriorityCard = () => {
  return (
    <View className="mt-5 flex-1 flex-col bg-base-100 rounded-3xl border border-base-300 p-5">
      <View className="flex flex-row justify-between items-center">
        <Text className="text-base-content/75">High priority items</Text>
        <View className="bg-red-400 px-3 py-2 rounded-l-full rounded-r-full">
          <Text className="text-red-300 text-xs">Take action</Text>
        </View>
      </View>
      <Text className="text-4xl py-2 text-base-content">3</Text>
      <Text className="text-base-content/50 text-xs">
        Prioritize these items first
      </Text>
    </View>
  );
};

export default HighPriorityCard;
