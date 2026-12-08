import { useGroceryStore } from "@/store/grocery-store";
import { View } from "react-native";
import InsightCard from "./InsightCard";
import UserCard from "./UserCard";

const InsightsHeroSection = () => {
  const insightCardContent = [
    { icon: "clock", title: "PENDING" },
    { icon: "check", title: "COMPLETED" },
    { icon: "stack", title: "TOTAL" },
  ];
  const { items } = useGroceryStore();

  return (
    <View>
      <UserCard />
      <View className="flex flex-row mt-5 gap-2 items-stretch">
        {insightCardContent.map((insight, index) => {
          const totalLength =
            insight.title === "TOTAL"
              ? items.length
              : insight.title === "COMPLETED"
                ? items.filter((item) => item.purchased).length
                : items.filter((item) => !item.purchased).length;
          return (
            <InsightCard
              {...insight}
              key={insight.title || index}
              total={totalLength}
              style="flex-1 flex-col bg-base-100 rounded-2xl border border-base-300 p-3"
            />
          );
        })}
      </View>
    </View>
  );
};

export default InsightsHeroSection;
