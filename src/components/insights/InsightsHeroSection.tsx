import { useGroceryStore } from "@/store/grocery-store";
import { View } from "react-native";
import InsightCard from "./InsightCard";
import UserCard from "./UserCard";

const InsightsHeroSection = () => {
  const { items } = useGroceryStore();
  const completedCount = items.filter((item) => item.purchased).length;
  const pendingCount = items.length - completedCount;
  const insightCardContent = [
    { icon: "clock", title: "PENDING", total: pendingCount },
    { icon: "check", title: "COMPLETED", total: completedCount },
    { icon: "stack", title: "TOTAL", total: items.length },
  ];

  return (
    <View>
      <UserCard />
      <View className="flex flex-row mt-5 gap-2 items-stretch">
        {insightCardContent.map((insight, index) => {
          return (
            <InsightCard
              {...insight}
              key={insight.title || index}
              style="flex-1 flex-col bg-base-100 rounded-2xl border border-base-300 p-3"
            />
          );
        })}
      </View>
    </View>
  );
};

export default InsightsHeroSection;
