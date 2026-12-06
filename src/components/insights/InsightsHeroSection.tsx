import { View } from "react-native";
import InsightCard from "./InsightCard";
import UserCard from "./UserCard";

interface ChildProps {
  pending: number;
  completed: number;
  total: number;
}

const InsightsHeroSection = (
  // { pending, completed, total }: ChildProps
) => {
  const insightCardContent = [
    { icon: "clock", title: "PENDING", total: 6 },
    { icon: "check", title: "COMPLETED", total: 3 },
    { icon: "stack", title: "TOTAL", total: 9 },
  ];
  return (
    <View>
      <UserCard />
      <View className="flex flex-row mt-5 gap-2 items-stretch">
        {insightCardContent.map((insight, index) => {
          return (
            <InsightCard
              {...insight}
              key={insight.title}
              style="flex-1 flex-col bg-base-100 rounded-2xl border border-base-300 p-3"
            />
          );
        })}
      </View>
    </View>
  );
};

export default InsightsHeroSection;
