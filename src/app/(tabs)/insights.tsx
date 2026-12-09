import HighPriorityCard from "@/components/insights/HighPriorityCard";
import InsightsHeroSection from "@/components/insights/InsightsHeroSection";
import StatSection from "@/components/insights/StatSection";
import TabScreenBackground from "@/components/TabScreenBackground";
import { ScrollView, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const InsightsPage = () => {
  return (
    <View className="flex-1 bg-base-200 pt-5 px-5">
      <TabScreenBackground />
      <SafeAreaView className="flex-1" edges={["top"]}>
        <ScrollView showsVerticalScrollIndicator={false}>
          <InsightsHeroSection />
          <StatSection />
          <HighPriorityCard />
        </ScrollView>
      </SafeAreaView>
    </View>
  );
};

export default InsightsPage;
