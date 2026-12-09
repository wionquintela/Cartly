import { Text, View } from "react-native";

const HighPriorityCard = () => {
  return (
    <View className="mt-5 flex-1 flex-col bg-base-100 rounded-3xl border border-base-300 p-5">
      <View className="flex flex-row justify-between">
        <Text>High priority remaining</Text>
        <View className="bg-red-500 px-3 py-2 rounded-l-full rounded-r-full">
          <Text className="text-red-300">Take action</Text>
        </View>
      </View>
      <Text>3</Text>
    </View>
  );
};

export default HighPriorityCard;
