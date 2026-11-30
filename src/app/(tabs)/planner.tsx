import PlannerHeroCard from "@/components/planner/PlannerHeroCard";
import TabScreenBackground from "@/components/TabScreenBackground";
import { View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
const PlannerPage = () => {
  return (
    <View className="flex-1 bg-base-200 pt-5 px-5">
      <TabScreenBackground />
      <SafeAreaView>
        <PlannerHeroCard />
      </SafeAreaView>
    </View>
  );
};

export default PlannerPage;
