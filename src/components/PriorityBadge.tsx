import { capitalizeFirstLetter } from "@/utils/formatter";
import { Text, View } from "react-native";

interface ChildProps {
  priority: string;
}

const PriorityBadge = ({ priority }: ChildProps) => {
  return (
    <View
      className={`rounded-md p-2 border ${priority === "high" ? "border-red-500 bg-red-100" : priority === "medium" ? "border-green-500 bg-green-100" : "border-blue-500 bg-blue-100"}`}
    >
      <Text
        className={`text-[8px] text-base-content ${priority === "high" ? "text-red-500" : priority === "medium" ? "text-green-500" : "text-blue-500 "}`}
      >
        {capitalizeFirstLetter(priority)}
      </Text>
    </View>
  );
};

export default PriorityBadge;
