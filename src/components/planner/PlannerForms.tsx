import Ionicons from "@expo/vector-icons/Ionicons";
import { cssInterop } from "nativewind";
import { Pressable, Text, TextInput, View } from "react-native";
import CategoryBadge from "../CategoryBadge";
import PriorityBadge from "../PriorityBadge";

cssInterop(Ionicons, {
  className: {
    target: "style",
    nativeStyleToProp: {
      color: true,
    },
  },
});

const PlannerForms = () => {
  const categories = ["Dairy", "Produce", "Snacks", "Pantry", "Bakery"];
  const priorities = ["Low", "Medium", "High"];
  return (
    <View className="flex flex-col gap-5 justify-between w-full border border-base-300 rounded-[25px] py-5 px-7 bg-base-100">
      <View className="flex flex-col w-full">
        <Text className="text-base-content/75 text-sm">Item name</Text>
        <View className="flex flex-row items-center mt-3 rounded-lg bg-primary/25 border border-primary/75 p-2">
          <Ionicons
            name="bag-handle"
            size={25}
            className="text-primary-content/75 pl-1 pr-3"
          />
          <TextInput
            placeholder="Ex. Eggs"
            className="text-primary-content/75 text-xs flex-1"
          ></TextInput>
        </View>
      </View>
      <View className="flex flex-col w-full">
        <Text className="text-base-content/75 text-sm">Quantity</Text>
        <View className="flex flex-row items-center mt-3 rounded-lg bg-primary/25 border border-primary/75 p-2">
          <Text className="text-primary-content/75 px-3">#</Text>
          <TextInput
            placeholder="1"
            className="text-primary-content/75 text-xs flex-1"
          ></TextInput>
        </View>
      </View>
      <View className="flex flex-col w-full">
        <Text className="text-base-content/75 text-sm">Category</Text>
        <View className="flex flex-row flex-wrap">
          {categories.map((category) => {
            return (
              <View className="mx-1 mt-3">
                <CategoryBadge
                  parentStyle="flex self-start justify-center bg-primary/25 py-2 px-4 rounded-l-full rounded-r-full border border-primary"
                  textStyle="text-primary text-xs"
                  category={category}
                />
              </View>
            );
          })}
        </View>
      </View>
      <View className="flex flex-col w-full">
        <Text className="text-base-content/75 text-sm">Priority</Text>
        <View className="flex flex-row justify-start mt-3">
          {priorities.map((priority) => {
            return (
              <View className="flex-1 mx-2">
                <PriorityBadge
                  parentStyle="flex justify-center bg-primary/25 py-2 px-4 rounded-l-full rounded-r-full border border-primary"
                  textStyle="text-primary text-xs"
                  priority={priority}
                />
              </View>
            );
          })}
        </View>
      </View>
      <Pressable className="mt-3 flex justify-center items-center rounded-md p-5 border border-base-300">
        <Text className="text-base-content font-bold">Add to List</Text>
      </Pressable>
    </View>
  );
};

export default PlannerForms;
