import { useGroceryStore } from "@/store/grocery-store";
import Ionicons from "@expo/vector-icons/Ionicons";
import { cssInterop } from "nativewind";
import { Text, View } from "react-native";

cssInterop(Ionicons, {
  className: {
    target: "style",
    nativeStyleToProp: {
      color: true,
    },
  },
});

const PlannerHeroCard = () => {
  const { items } = useGroceryStore();

  const pendingItems = items.filter((item) => !item.purchased).length;
  const highPriorityItems = items.filter(
    (item) => item.priority === "high",
  ).length;
  const totalItems = items.length;
  return (
    <View className="flex flex-col justify-between w-full border border-base-300 rounded-[25px] p-5 bg-base-100/75">
      <View className="flex flex-row py-2">
        <View className="w-5/6 pl-2 pr-1">
          <Text className="text-sm text-base-content/75">GROCERY PLANNER</Text>
          <Text className="py-2 text-2xl text-base-content font-extrabold">
            All in one grocery, for your comfort.
          </Text>
          <Text className="text-xs text-base-content/75">
            Organize your next grocery run with in one app.
          </Text>
        </View>
        <View className="w-1/6">
          <View className="flex items-center justify-center px-3 py-4 bg-primary rounded-xl">
            <Ionicons name="cart-outline" size={25} className="text-base-100" />
          </View>
        </View>
      </View>
      <View className="flex flex-row gap-2">
        <View className="flex-1 flex flex-col rounded-lg bg-base-100 border border-base-300 p-3">
          <Text className="text-[8px] text-base-content/75">PENDING</Text>
          <Text className="text-sm text-base-content/75">{pendingItems}</Text>
        </View>
        <View className="flex-1 flex flex-col rounded-lg bg-base-100 border border-base-300 p-3">
          <Text className="text-[8px] text-base-content/75">HIGH PRIORITY</Text>
          <Text className="text-sm text-base-content/75">
            {highPriorityItems}
          </Text>
        </View>
        <View className="flex-1 flex flex-col rounded-lg bg-base-100 border border-base-300 p-3">
          <Text className="text-[8px] text-base-content/75">UNITS</Text>
          <Text className="text-sm  text-base-content/75">{totalItems}</Text>
        </View>
      </View>
    </View>
  );
};

export default PlannerHeroCard;
