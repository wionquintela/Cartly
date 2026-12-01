import { Text, View } from "react-native";

interface ChildProps {
  category: string;
  parentStyle: string;
  textStyle: string;
}

const CategoryBadge = ({ category, parentStyle, textStyle }: ChildProps) => {
  return (
    <View className={parentStyle}>
      <Text className={textStyle}>{category}</Text>
    </View>
  );
};

export default CategoryBadge;
