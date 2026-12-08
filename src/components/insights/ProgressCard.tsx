import { useGroceryStore } from "@/store/grocery-store";
import { Text, View } from "react-native";
import * as Progress from "react-native-progress";

const ProgressCard = () => {
  const { items } = useGroceryStore();
  const completedCount = items.filter((item) => item.purchased).length;
  const percentage = Math.floor((completedCount / items.length) * 100);
  return (
    <View className="mt-5 flex-1 flex-col bg-base-100 rounded-3xl border border-base-300 p-5">
      <View className="flex flex-row justify-between">
        <Text className="text-base-content">Completion rate</Text>
        <Text className="text-primary">{percentage}%</Text>
      </View>
      <View className="mt-4">
        <Progress.Bar
          progress={completedCount / items.length}
          width={null}
          height={20}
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
