import { Text, View } from "react-native";
import * as Progress from "react-native-progress";

const InnerProgressCard = () => {
  return (
    <View className="flex flex-col gap-2 py-1">
      <Text className="text-base-content/75 text-sm">Dairy</Text>
      <Progress.Bar
        progress={0.3}
        width={null}
        height={20}
        color={"#419400"}
        borderWidth={1}
        borderColor={"#181C16"}
        unfilledColor={"#EBF0E1"}
      />
    </View>
  );
};

export default InnerProgressCard;
