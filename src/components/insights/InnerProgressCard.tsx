import { Text, View } from "react-native";
import * as Progress from "react-native-progress";

interface ChildProps {
  title: string;
  progress: number;
  total: number;
}

const InnerProgressCard = ({ title, progress, total }: ChildProps) => {
  return (
    <View className="flex flex-col gap-2 py-1">
      <View className="flex flex-row justify-between items-center">
        <Text className="text-base-content/75 text-sm">{title}</Text>
        <Text className="text-base-content/25 text-sm">{total}</Text>
      </View>
      <Progress.Bar
        progress={progress}
        width={null}
        height={8}
        color={"#419400"}
        borderWidth={1}
        borderColor={"#181C16"}
        unfilledColor={"#EBF0E1"}
      />
    </View>
  );
};

export default InnerProgressCard;
