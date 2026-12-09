import { Text, View } from "react-native";
import * as Progress from "react-native-progress";

interface ChildProps {
  title: string;
  progress: number;
}

const InnerProgressCard = ({ title, progress }: ChildProps) => {
  return (
    <View className="flex flex-col gap-2 py-1">
      <Text className="text-base-content/75 text-sm">{title}</Text>
      <Progress.Bar
        progress={progress}
        width={null}
        height={10}
        color={"#419400"}
        borderWidth={1}
        borderColor={"#181C16"}
        unfilledColor={"#EBF0E1"}
      />
    </View>
  );
};

export default InnerProgressCard;
