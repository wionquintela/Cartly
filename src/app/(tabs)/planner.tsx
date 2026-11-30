import PlannerForms from "@/components/planner/PlannerForms";
import PlannerHeroCard from "@/components/planner/PlannerHeroCard";
import TabScreenBackground from "@/components/TabScreenBackground";
import { Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
const PlannerPage = () => {
  return (
    <View className="flex-1 bg-base-200 pt-5 px-5">
      <TabScreenBackground />
      <SafeAreaView>
        <PlannerHeroCard />
        <View>
          <Text>BUILD YOUR LIST</Text>
          <Text>
            Add items including name, quantity, category, and priority level.
          </Text>
        </View>
        <View>
          <PlannerForms />
        </View>
      </SafeAreaView>
    </View>
  );
};

export default PlannerPage;
