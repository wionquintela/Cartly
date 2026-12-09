import { useGroceryStore } from "@/store/grocery-store";
import { Text, View } from "react-native";

const HighPriorityCard = () => {
  const { items } = useGroceryStore();
  const highPriorityCount = items.filter(
    (item) => item.priority === "high",
  ).length;
  return (
    <View className="mt-5 flex-1 flex-col bg-base-100 rounded-3xl border border-base-300 p-5">
      <View className="flex flex-row justify-between items-center">
        <Text className="text-base-content/75">High priority items</Text>
        {highPriorityCount === 0 ? (
          ""
        ) : (
          <View className="bg-red-400 px-3 py-2 rounded-l-full rounded-r-full">
            <Text className="text-red-300 text-xs">Take action</Text>
          </View>
        )}
      </View>
      <Text className="text-4xl py-2 text-base-content">
        {highPriorityCount}
      </Text>
      <Text className="text-base-content/50 text-xs">
        {highPriorityCount === 0
          ? "You're good"
          : "Prioritize these items first"}
      </Text>
    </View>
  );
};

export default HighPriorityCard;
