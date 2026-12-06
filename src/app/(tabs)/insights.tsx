import InsightsHeroSection from "@/components/insights/InsightsHeroSection";
import StatSection from "@/components/insights/StatSection";
import TabScreenBackground from "@/components/TabScreenBackground";
import { useGroceryStore } from "@/store/grocery-store";
import { ScrollView, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const InsightsPage = () => {
  const { items } = useGroceryStore();
  const totalItems = items.length;
  const pendingItems = items.filter((item) => !item.purchased);
  const completedItems = items.filter((item) => item.purchased);

  return (
    <View className="flex-1 bg-base-200 pt-5 px-5">
      <TabScreenBackground />
      <SafeAreaView className="flex-1" edges={["top"]}>
        <ScrollView showsVerticalScrollIndicator={false}>
          <InsightsHeroSection
          // pending={pendingItems}
          // completed={completedItems}
          // total={totalItems}
          />
          <StatSection />
        </ScrollView>
      </SafeAreaView>
    </View>
  );
};

export default InsightsPage;
