import {
  Apple,
  CakeSlice,
  Carton,
  Cookie,
  Groceries,
} from "lucide-react-native";
import { Text, View } from "react-native";

interface ChildProps {
  category: string;
  parentStyle: string;
  textStyle: string;
}

const CategoryBadge = ({ category, parentStyle, textStyle }: ChildProps) => {
  let icon;
  switch (category) {
    case "Dairy":
      icon = <Carton />;
      break;
    case "Produce":
      icon = <Apple />;
      break;
    case "Snacks":
      icon = <Cookie />;
      break;
    case "Pantry":
      icon = <Groceries />;
      break;
    case "Bakery":
      icon = <CakeSlice />;
      break;
    default:
      icon = "";
      break;
  }

  return (
    <View className={`flex flex-row items-center ${parentStyle}`}>
      <View className="pr-2">{icon || <Text>?</Text>}</View>
      <Text className={textStyle}>{category}</Text>
    </View>
  );
};

export default CategoryBadge;
