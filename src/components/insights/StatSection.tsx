import { View } from "react-native";
import CategoryStatsCard from "./CategoryStatsCard";
import ProgressCard from "./ProgressCard";

const StatSection = () => {
  return (
    <View>
      <ProgressCard />
      <CategoryStatsCard />
    </View>
  );
};

export default StatSection;
