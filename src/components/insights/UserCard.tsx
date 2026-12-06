import { SquareArrowRightExit } from "lucide-react-native";
import { cssInterop } from "nativewind";
import { Image, Text, View } from "react-native";

cssInterop(SquareArrowRightExit, {
  className: {
    target: "style",
    nativeStyleToProp: {
      color: true,
    },
  },
});

const UserCard = () => {
  return (
    <View className="flex flex-row justify-between gap-4 items-center w-full border border-base-300 rounded-[25px] p-5 bg-base-100">
      <View className="">
        <Image
          source={require("@/assets/images/icon.png")}
          className="w-[55px] h-[55px] rounded-xl"
        />
      </View>
      <View className="flex-1 flex-col">
        <Text className="text-[8px] text-base-content/75">SIGNED IN AS</Text>
        <Text className="text-md text-base-content font-extrabold">
          USERNAME
        </Text>
        <Text className="text-[10px] text-base-content/75">user@gmail.com</Text>
      </View>
      <View className="rounded-lg p-3 bg-red-100">
        <SquareArrowRightExit className="text-red-500" />
      </View>
    </View>
  );
};

export default UserCard;
