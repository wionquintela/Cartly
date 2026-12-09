import { useGroceryStore } from "@/store/grocery-store";
import { Text, View } from "react-native";
import * as Progress from "react-native-progress";

const ListHeroCard = () => {
  const { items, isLoading } = useGroceryStore();
  const completedCount = items.filter((item) => item.purchased).length;
  const progress = items.length > 0 ? completedCount / items.length : 0;

  if (isLoading) {
    return null;
  }

  return (
    <View className="w-full justify-center items-start border border-base-300 rounded-[25px] p-5 bg-base-100/75">
      <View className="w-full">
        <Text className="text-sm text-base-content/75 p-1">TODAY</Text>
        <Text className="text-4xl font-inter-bold text-base-content p-1">
          Your Cartly List
        </Text>
        <View className="w-full  flex-row items-center">
          <Text className="mx-1 text-xs text-base-content/75">
            {completedCount} out of {items.length} completed
          </Text>
        </View>
        <View className="py-2">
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
    </View>
  );
};

export default ListHeroCard;
