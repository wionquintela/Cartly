import { useGroceryStore } from "@/store/grocery-store";
import { Text, View } from "react-native";
import * as Progress from "react-native-progress";

const ProgressCard = () => {
  const { items, isLoading } = useGroceryStore();
  const completedCount = items.filter((item) => item.purchased).length;
  const progress = items.length > 0 ? completedCount / items.length : 0;
  const percentage = Math.floor(progress * 100);

  if (isLoading) {
    return null;
  }
  return (
    <View className="mt-5 flex-1 flex-col bg-base-100 rounded-3xl border border-base-300 p-5">
      <View className="flex flex-row justify-between">
        <Text className="text-base-content/75">Completion rate</Text>
        <Text className="text-primary">{percentage}%</Text>
      </View>
      <View className="mt-4">
        <Progress.Bar
          progress={progress}
          width={null}
          height={10}
          color={"#419400"}
          borderWidth={1}
          borderColor={"#181C16"}
          unfilledColor={"#EBF0E1"}
        />
      </View>
    </View>
  );
};

export default ProgressCard;
