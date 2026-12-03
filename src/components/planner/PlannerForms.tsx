import Ionicons from "@expo/vector-icons/Ionicons";
import { cssInterop } from "nativewind";
import { useState } from "react";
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
  const [itemName, setItemName] = useState("");
  const [itemQuantity, setItemQuantity] = useState<number | null>(null);
  const [itemCategory, setItemCategory] = useState("");
  const [itemPriority, setItemPriority] = useState("");

  async function addToList() {
    alert(`${itemName} ${itemQuantity} ${itemCategory} ${itemPriority}`);
  }

  return (
    <View className="flex flex-col gap-5 justify-between w-full border border-base-300 rounded-[25px] py-5 px-7 bg-base-100">
      <View className="flex flex-col w-full">
        <Text className="text-base-content/75 text-sm">Item name</Text>
        <View className="flex flex-row items-center mt-3 rounded-lg bg-primary/25 border border-primary/75 p-2">
          <Ionicons
            name="bag-handle"
            size={25}
            className="text-base-content/75 pl-1 pr-3"
          />
          <TextInput
            placeholder="Ex. Eggs"
            value={itemName}
            onChangeText={(newItem) => setItemName(newItem)}
            className="text-sm flex-1 placeholder:text-base-content/75 text-base-content/75" // DONT DELETE placeholder and text same color
          ></TextInput>
        </View>
      </View>
      <View className="flex flex-col w-full">
        <Text className="text-base-content/75 text-sm">Quantity</Text>
        <View className="flex flex-row items-center mt-3 rounded-lg bg-primary/25 border border-primary/75 p-2">
          <Text className="text-base-content/75 px-3">#</Text>
          <TextInput
            value={itemQuantity !== null ? String(itemQuantity) : ""}
            className="placeholder:text-base-content/75 text-base-content/75 text-sm flex-1" //placeholder and text same color
            onChangeText={(text) => {
              const num = text.replace(/[^0-9]/g, "").replace(/^0+/, "");
              setItemQuantity(num === "" ? null : Math.min(99, Number(num)));
            }}
            keyboardType="number-pad"
            maxLength={2}
            placeholder="1"
            placeholderTextColor="#000000"
          />
        </View>
      </View>
      <View className="flex flex-col w-full">
        <Text className="text-base-content/75 text-sm">Category</Text>
        <View className="flex flex-row flex-wrap mt-3">
          {categories.map((item, index) => {
            return (
              <Pressable
                onPress={() => setItemCategory(item)}
                className="self-start m-2"
                key={index}
              >
                {({ pressed }) => (
                  <CategoryBadge
                    parentStyle={`flex self-start justify-center ${itemCategory === item || pressed ? "bg-primary/50" : "bg-primary/25"} py-3 px-5 rounded-l-full rounded-r-full border border-primary`}
                    textStyle="text-primary text-xs"
                    category={item}
                  />
                )}
              </Pressable>
            );
          })}
        </View>
      </View>
      <View className="flex flex-col w-full">
        <Text className="text-base-content/75 text-sm">Priority</Text>
        <View className="flex flex-row justify-start mt-3">
          {priorities.map((item, index) => {
            return (
              <Pressable
                onPress={() => setItemPriority(item)}
                className="flex-1 mx-2"
                key={index}
              >
                {({ pressed }) => (
                  <PriorityBadge
                    parentStyle={`flex justify-center items-center ${itemPriority === item || pressed ? "bg-primary/50" : "bg-primary/25"}  py-3 px-4 rounded-l-full rounded-r-full border border-primary`}
                    textStyle="text-primary text-xs"
                    priority={item}
                  />
                )}
              </Pressable>
            );
          })}
        </View>
      </View>
      <Pressable onPress={() => addToList()}>
        {({ pressed }) => (
          <View
            className={`${pressed ? "bg-neutral" : ""} mt-3 flex justify-center items-center rounded-md p-5 border border-base-300`}
          >
            {" "}
            <Text
              className={`flex-1 ${pressed ? "text-base-100" : "text-base-content"} font-bold`}
            >
              Add to List
            </Text>
          </View>
        )}
      </Pressable>
    </View>
  );
};

export default PlannerForms;
