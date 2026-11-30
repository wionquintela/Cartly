import Ionicons from "@expo/vector-icons/Ionicons";
import { cssInterop } from "nativewind";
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
  handleTogglePurchased: () => Promise<void>;
}

const CircleCheckbox = ({ isChecked, handleTogglePurchased }: ChildProps) => {
  return (
    <Pressable onPress={handleTogglePurchased}>
      <View
        className={`flex justify-center items-center rounded-full border border-base-300 transition ${isChecked ? "bg-primary" : "bg-base-100"} w-10 h-10`}
      >
        {isChecked ? (
          <Ionicons
            name="checkmark-outline"
            size={20}
            className="text-base-100"
          />
        ) : (
          ""
        )}
      </View>
    </Pressable>
  );
};

export default CircleCheckbox;
