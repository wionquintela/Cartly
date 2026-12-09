import { useGroceryStore } from "@/store/grocery-store";
import { Text, View } from "react-native";
import InnerProgressCard from "./InnerProgressCard";

const CategoryStatsCard = () => {
  const { items, isLoading } = useGroceryStore();
  const dairyProgress =
    items.filter((item) => item.category === "Dairy" && item.purchased).length /
    items.filter((item) => item.category === "Dairy").length;
  const produceProgress =
    items.filter((item) => item.category === "Produce" && item.purchased)
      .length / items.filter((item) => item.category === "Produce").length;
  const snackProgress =
    items.filter((item) => item.category === "Snacks" && item.purchased)
      .length / items.filter((item) => item.category === "Snacks").length;
  const pantryProgress =
    items.filter((item) => item.category === "Pantry" && item.purchased)
      .length / items.filter((item) => item.category === "Pantry").length;
  const bakeryProgress =
    items.filter((item) => item.category === "Bakery" && item.purchased)
      .length / items.filter((item) => item.category === "Bakery").length;
  const categories = [
    {
      title: "Dairy",
      progress: dairyProgress,
      total: items.filter((item) => item.category === "Dairy").length,
    },
    {
      title: "Produce",
      progress: produceProgress,
      total: items.filter((item) => item.category === "Produce").length,
    },
    {
      title: "Snacks",
      progress: snackProgress,
      total: items.filter((item) => item.category === "Snacks").length,
    },
    {
      title: "Pantry",
      progress: pantryProgress,
      total: items.filter((item) => item.category === "Pantry").length,
    },
    {
      title: "Bakery",
      progress: bakeryProgress,
      total: items.filter((item) => item.category === "Bakery").length,
    },
  ];

  if (isLoading) {
    return null;
  }

  return (
    <View className="mt-3 flex-1 flex-col bg-base-100 rounded-3xl border border-base-300 p-5">
      <Text className="text-base-content/75">Item by category</Text>
      <View className="mt-4">
        {categories.map((category, index) => {
          return <InnerProgressCard {...category} key={index} />;
        })}
      </View>
    </View>
  );
};

export default CategoryStatsCard;
