import { capitalizeFirstLetter } from "@/utils/formatter";
import { Text, View } from "react-native";

interface ChildProps {
  priority: string;
  parentStyle: string;
  textStyle: string;
}

const PriorityBadge = ({ parentStyle, textStyle, priority }: ChildProps) => {
  return (
    <View className={parentStyle}>
      <Text className={textStyle}>{capitalizeFirstLetter(priority)}</Text>
    </View>
  );
};

export default PriorityBadge;
