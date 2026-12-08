import { View } from "react-native";
import CategoryProgressCard from "./CategoryProgressCard";
import ProgressCard from "./ProgressCard";

const StatSection = () => {
  return (
    <View>
      <ProgressCard />
      <CategoryProgressCard />
    </View>
  );
};

export default StatSection;
