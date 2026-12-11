import HighPriorityCard from "@/components/insights/HighPriorityCard";
import InsightsHeroSection from "@/components/insights/InsightsHeroSection";
import StatSection from "@/components/insights/StatSection";
import { AlertModal } from "@/components/Modal";
import TabScreenBackground from "@/components/TabScreenBackground";
import { useGroceryStore } from "@/store/grocery-store";
import { useState } from "react";
import { Pressable, ScrollView, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const InsightsPage = () => {
  const { items, clearPurchased } = useGroceryStore();
  const [isLoading, setIsLoading] = useState(false);
  const [showModal, setShowModal] = useState(false);

  async function clearPurchasedItems() {
    setIsLoading(true);
    try {
      await clearPurchased();
    } catch (error) {
      setShowModal(true);
    } finally {
      setIsLoading(false);
    }
  }

  const completedCount = items.filter((item) => item.purchased).length;
  const noPurchased = completedCount === 0;

  return (
    <View className="flex-1 bg-base-200 pt-5 px-5">
      {showModal ? (
        <AlertModal
          title="Error"
          subtitle="Failed clearing purchased."
          buttonText="OK"
          showModal={showModal}
          setShowModal={setShowModal}
        />
      ) : null}
      <TabScreenBackground />
      <SafeAreaView className="flex-1" edges={["top"]}>
        <ScrollView showsVerticalScrollIndicator={false}>
          <InsightsHeroSection />
          <StatSection />
          <HighPriorityCard />
          <Pressable
            onPress={() => clearPurchasedItems()}
            className="my-5"
            disabled={noPurchased}
          >
            {({ pressed }) => (
              <View
                className={`${noPurchased ? "bg-primary/50" : "bg-primary"} ${pressed ? "bg-neutral" : "bg-primary"} flex justify-center items-center rounded-xl p-5 border border-base-300`}
              >
                <Text
                  className={`${pressed ? "text-white" : "text-base-100"} font-bold`}
                >
                  Clear completed items
                </Text>
              </View>
            )}
          </Pressable>
        </ScrollView>
      </SafeAreaView>
    </View>
  );
};

export default InsightsPage;
