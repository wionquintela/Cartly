import { Text, View } from "react-native";
import * as Progress from "react-native-progress";

const ProgressCard = () => {
  return (
    <View className="mt-5 flex-1 flex-col bg-base-100 rounded-3xl border border-base-300 p-5">
      <View className="flex flex-row justify-between">
        <Text className="text-base-content">Completion rate</Text>
        <Text className="text-primary">30%</Text>
      </View>
      <View className="mt-4">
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
    </View>
  );
};

export default ProgressCard;
