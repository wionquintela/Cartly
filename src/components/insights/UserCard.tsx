import { SquareArrowRightExit } from "lucide-react-native";
import { cssInterop } from "nativewind";
import { useState } from "react";
import { ActivityIndicator, Image, Pressable, Text, View } from "react-native";

cssInterop(SquareArrowRightExit, {
  className: {
    target: "style",
    nativeStyleToProp: {
      color: true,
    },
  },
});

const UserCard = () => {
  const [loading, setLoading] = useState(false);
  const [showModal, setShowModal] = useState(false);

  return (
    <>
      <View className="flex flex-row justify-between gap-4 items-center w-full border border-base-300 rounded-[25px] p-5 bg-base-100">
        <View className="">
          <Image
            source={require("@/assets/images/icon.png")}
            className="w-[55px] h-[55px] rounded-xl"
          />
        </View>
        <View className="flex-1 flex-col">
          <Text className="text-[8px] text-base-content/75">SIGNED IN AS</Text>
          <Text className="text-md text-base-content font-extrabold">Wion</Text>
          <Text className="text-[8px] text-base-content/75">
            wion@gmail.com
          </Text>
        </View>
        <Pressable
          onPress={() => setShowModal(true)}
          className="rounded-lg p-3 bg-red-100"
        >
          {loading ? (
            <ActivityIndicator size={20} color="#ef4444" />
          ) : (
            <SquareArrowRightExit className="text-red-500" />
          )}
        </Pressable>
      </View>
    </>
  );
};

export default UserCard;
