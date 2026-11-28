import Ionicons from "@expo/vector-icons/Ionicons";
import { cssInterop } from "nativewind";
import { Dispatch, SetStateAction } from "react";
import { Pressable, View } from "react-native";

cssInterop(Ionicons, {
  className: {
    target: "style",
    nativeStyleToProp: {
      color: true,
    },
  },
});

interface ChildProps {
  isChecked: boolean;
  setIsChecked: Dispatch<SetStateAction<boolean>>;
}

const CircleCheckbox = ({ isChecked, setIsChecked }: ChildProps) => {
  return (
    <Pressable onPress={() => setIsChecked(!isChecked)}>
      <View
        className={`flex justify-center items-center rounded-full border border-base-300 transition ${isChecked ? "bg-primary" : "bg-base-100"} w-10 h-10`}
      >
        {isChecked ? (
          <Ionicons
            name="checkmark-outline"
            size={20}
            className="text-base-300"
          />
        ) : (
          ""
        )}
      </View>
    </Pressable>
  );
};

export default CircleCheckbox;
