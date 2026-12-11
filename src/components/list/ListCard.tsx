import { GroceryItem, useGroceryStore } from "@/store/grocery-store";
import Ionicons from "@expo/vector-icons/Ionicons";
import { cssInterop } from "nativewind";
import { memo, useState } from "react";
import { ActivityIndicator, Pressable, Text, View } from "react-native";
import CategoryBadge from "../CategoryBadge";
import CircleCheckbox from "../CircleCheckbox";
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

const ListCard = memo(
  ({ id, name, category, quantity, purchased, priority }: GroceryItem) => {
    const [isRemoveClicked, setIsRemoveClicked] = useState(false);
    const [showModal, setShowModal] = useState(false);
    const [isToggling, setIsToggling] = useState(false);

    const { updateQuantity, removeItem, togglePurchased } = useGroceryStore();

    const handleQuantityChange = async (delta: number) => {
      const nextQuantity = quantity + delta;
      await updateQuantity(id, nextQuantity);
      return;
    };

    const handleRemove = async () => {
      setIsRemoveClicked(true);
      try {
        await removeItem(id);
        return;
      } catch (error) {
        console.log("Error in handleRemove function", error);
        setShowModal(true);
      } finally {
        setIsRemoveClicked(false);
        setShowModal(false);
      }
    };

    const handleTogglePurchased = async () => {
      if (isToggling) return;
      setIsToggling(true);
      try {
        await togglePurchased(id);
      } catch (error) {
        console.log("Error in handleTogglePurchased", error);
        setShowModal(true);
      } finally {
        setIsToggling(false);
      }
    };

    return (
      <>
        <AlertModal
          title="Error"
          subtitle="Failed removing item, please try again"
          buttonText="OK"
          showModal={showModal}
          setShowModal={setShowModal}
        />
        <View
          key={id}
          className={` flex flex-row justify-between w-full border border-base-300 rounded-[25px] p-5 bg-base-100`}
        >
          {/*Top row */}
          <View className="">
            <CircleCheckbox
              isChecked={purchased}
              handleTogglePurchased={handleTogglePurchased}
            />
          </View>
          <View className="ml-2 flex flex-col justify-start w-1/2">
            <Text className="text-base-content text-md">{name}</Text>
            <View className="flex flex-row items-center mt-3 mb-5 gap-2">
              <CategoryBadge
                parentStyle="flex self-start justify-center bg-primary/25 px-3 py-2 rounded-l-full rounded-r-full border border-primary"
                textStyle="text-primary text-[8px]"
                category={category}
              />
              <PriorityBadge
                priority={priority}
                parentStyle={`px-3 py-2 rounded-l-full rounded-r-full border ${priority === "high" ? "border-red-500 bg-red-100" : priority === "medium" ? "border-green-500 bg-green-100" : "border-blue-500 bg-blue-100"}`}
                textStyle={`text-[8px] text-base-content ${priority === "high" ? "text-red-500" : priority === "medium" ? "text-green-500" : "text-blue-500 "}`}
              />
            </View>

            <View className="flex flex-row justify-between items-center">
              <Pressable
                onPress={() => handleQuantityChange(-1)}
                disabled={isRemoveClicked || purchased}
                className={`${isRemoveClicked || purchased ? "bg-base-200" : ""} p-3 border border-base-300 rounded-[10px] active:bg-base-200`}
              >
                <Ionicons
                  name="remove-outline"
                  size={20}
                  className={`${isRemoveClicked || purchased ? "text-base-content/50" : "text-base-content"}`}
                />
              </Pressable>
              <Text className="mx-5 text-sm text-base-content">{quantity}</Text>
              <Pressable
                onPress={() => handleQuantityChange(+1)}
                disabled={isRemoveClicked || purchased}
                className={`${isRemoveClicked || purchased ? "bg-base-200" : ""} p-3 border border-base-300 rounded-[10px] active:bg-base-200`}
              >
                <Ionicons
                  name="add-outline"
                  size={20}
                  className={`${isRemoveClicked || purchased ? "text-base-content/50" : "text-base-content"}`}
                />
              </Pressable>
            </View>
          </View>
          <View className="flex w-auto flex-row items-start justify-end">
            <Pressable
              onPress={handleRemove}
              disabled={isRemoveClicked}
              className={`${isRemoveClicked ? "bg-neutral/75" : ""} ml-2 bg-neutral p-3 rounded-md active:bg-neutral/75`}
            >
              {isRemoveClicked ? (
                <ActivityIndicator size={20} className="text-neutral-content" />
              ) : (
                <Ionicons
                  name="close-outline"
                  size={20}
                  className="text-neutral-content"
                />
              )}
            </Pressable>
          </View>
        </View>
      </>
    );
  },
);

export default ListCard;
