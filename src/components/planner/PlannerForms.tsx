import {
  GroceryCategory,
  GroceryPriority,
  useGroceryStore,
} from "@/store/grocery-store";
import Ionicons from "@expo/vector-icons/Ionicons";
import { useRouter } from "expo-router";
import { cssInterop } from "nativewind";
import { useState } from "react";
import { Pressable, Text, TextInput, View } from "react-native";
import CategoryBadge from "../CategoryBadge";
import { AlertModal } from "../Modal";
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
  const { addItem } = useGroceryStore();
  const router = useRouter();
  //item states
  const categories: GroceryCategory[] = [
    "Dairy",
    "Produce",
    "Snacks",
    "Pantry",
    "Bakery",
  ];
  const priorities: GroceryPriority[] = ["low", "medium", "high"];
  const [item, setItem] = useState<{
    name: string;
    quantity: number;
    category: GroceryCategory | "";
    priority: GroceryPriority | "";
  }>({ name: "", quantity: 1, category: "", priority: "" });
  const isFormEmpty =
    !item.name.trim() || !item.quantity || !item.category || !item.priority;
  const [loading, setLoading] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [error, setError] = useState<{ title: string; message: string } | null>(
    null,
  );

  async function addToList() {
    setError(null);
    setLoading(true);
    if (
      !item.name.trim() ||
      !item.quantity ||
      !item.category ||
      !item.priority
    ) {
      setShowModal(true);
      setError({
        title: "Error",
        message: "Please complete all fields",
      });
      setLoading(false);
      return;
    }

    try {
      await addItem({
        name: item.name.trim(),
        quantity: item.quantity,
        category: item.category,
        priority: item.priority,
      });
      //clear after
      setItem({ name: "", quantity: 1, category: "", priority: "" });
      router.push("/(tabs)");
    } catch (error) {
      setError({ title: "Error", message: "Something went wrong" });
      setShowModal(true);
    } finally {
      setLoading(false);
    }
  }

  return (
    <>
      {error ? (
        <AlertModal
          title={error.title}
          subtitle={error.message}
          buttonText="OK"
          showModal={showModal}
          setShowModal={setShowModal}
        />
      ) : null}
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
              value={item.name}
              onChangeText={(newName) =>
                setItem((prev) => ({ ...prev, name: newName }))
              }
              className="text-sm flex-1 placeholder:text-base-content/75 text-base-content/75" // DONT DELETE placeholder and text same color
            />
          </View>
        </View>
        <View className="flex flex-col w-full">
          <Text className="text-base-content/75 text-sm">Quantity</Text>
          <View className="flex flex-row items-center mt-3 rounded-lg bg-primary/25 border border-primary/75 p-2">
            <Text className="text-base-content/75 px-3">#</Text>
            <TextInput
              value={String(item.quantity)}
              className="placeholder:text-base-content/75 text-base-content/75 text-sm flex-1" //placeholder and text same color
              onChangeText={(text) => {
                const num = text.replace(/[^0-9]/g, "").replace(/^0+/, "");
                setItem((prev) => ({
                  ...prev,
                  quantity: num === "" ? 1 : Math.min(99, Number(num)),
                }));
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
            {categories.map((category, index) => {
              return (
                <Pressable
                  onPress={() =>
                    setItem((prev) => ({ ...prev, category: category }))
                  }
                  className="self-start m-2"
                  key={index}
                >
                  {({ pressed }) => (
                    <CategoryBadge
                      parentStyle={`flex self-start justify-center ${item.category === category || pressed ? "bg-primary/50" : "bg-primary/25"} py-3 px-5 rounded-l-full rounded-r-full border border-primary`}
                      textStyle="text-primary text-xs"
                      category={category}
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
            {priorities.map((priority, index) => {
              return (
                <Pressable
                  onPress={() =>
                    setItem((prev) => ({ ...prev, priority: priority }))
                  }
                  className="flex-1 mx-2"
                  key={index}
                >
                  {({ pressed }) => (
                    <PriorityBadge
                      parentStyle={`flex justify-center items-center ${item.priority === priority || pressed ? "bg-primary/50" : "bg-primary/25"}  py-3 px-4 rounded-l-full rounded-r-full border border-primary`}
                      textStyle="text-primary text-xs"
                      priority={priority}
                    />
                  )}
                </Pressable>
              );
            })}
          </View>
        </View>
        <Pressable onPress={addToList} disabled={loading || isFormEmpty}>
          {({ pressed }) => (
            <View
              className={`mt-3 flex justify-center items-center rounded-xl p-5 border border-base-300 ${
                isFormEmpty || loading
                  ? "bg-neutral opacity-50"
                  : pressed
                    ? "bg-neutral"
                    : "bg-primary"
              }`}
            >
              <Text className="font-bold text-base-100">
                {loading ? "Adding..." : "Add to List"}
              </Text>
            </View>
          )}
        </Pressable>
      </View>
    </>
  );
};

export default PlannerForms;
