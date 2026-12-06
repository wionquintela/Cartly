import PlannerForms from "@/components/planner/PlannerForms";
import PlannerHeroCard from "@/components/planner/PlannerHeroCard";
import TabScreenBackground from "@/components/TabScreenBackground";
import { ScrollView, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
const PlannerPage = () => {
  return (
    <View className="flex-1 bg-base-200 pt-5 px-5">
      <TabScreenBackground />
      <SafeAreaView className="flex-1" edges={["top"]}>
        <ScrollView showsVerticalScrollIndicator={false}>
          <PlannerHeroCard />
          <View className="p-3">
            <Text className="text-sm text-base-content/75">
              BUILD YOUR LIST
            </Text>
            <Text className="text-[10px] text-base-content/75">
              Add items including name, quantity, category, and priority level.
            </Text>
          </View>
          <View>
            <PlannerForms />
          </View>
        </ScrollView>
      </SafeAreaView>
    </View>
  );
};

export default PlannerPage;
