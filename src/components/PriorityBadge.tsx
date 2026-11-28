import { capitalizeFirstLetter } from "@/utils/formatter";
import { Text, View } from "react-native";

interface ChildProps {
  priority: string;
}

const PriorityBadge = ({ priority }: ChildProps) => {
  return (
    <View
      className={`rounded-full py-2 px-3 border border-2 ${priority === "high" ? "border-red-200/75" : priority === "medium" ? "border-green-200/75" : "border-blue-200/75"}`}
    >
      <Text className={`text-[8px] text-base-content `}>
        {capitalizeFirstLetter(priority)}
      </Text>
    </View>
  );
};

export default PriorityBadge;
