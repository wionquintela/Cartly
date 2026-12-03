import {
  Apple,
  CakeSlice,
  Cookie,
  Milk,
  ShoppingBasket,
} from "lucide-react-native";
import { cssInterop } from "nativewind";
import { Text, View } from "react-native";

[Apple, CakeSlice, Cookie, Milk, ShoppingBasket].forEach((Icon) => {
  cssInterop(Icon, {
    className: {
      target: "style",
      nativeStyleToProp: {
        color: true,
      },
    },
  });
});

interface ChildProps {
  category: string;
  parentStyle: string;
  textStyle: string;
}

const CategoryBadge = ({ category, parentStyle, textStyle }: ChildProps) => {
  let icon;
  switch (category) {
    case "Dairy":
      icon = <Milk size={16} className="text-primary" />;
      break;
    case "Produce":
      icon = <Apple size={16} className="text-primary" />;
      break;
    case "Snacks":
      icon = <Cookie size={16} className="text-primary" />;
      break;
    case "Pantry":
      icon = <ShoppingBasket size={16} className="text-primary" />;
      break;
    case "Bakery":
      icon = <CakeSlice size={16} className="text-primary" />;
      break;
    default:
      icon = null;
  }

  return (
    <View className={`flex flex-row items-center ${parentStyle}`}>
      {icon && <View className="pr-2">{icon}</View>}
      <Text className={textStyle}>{category}</Text>
    </View>
  );
};

export default CategoryBadge;
