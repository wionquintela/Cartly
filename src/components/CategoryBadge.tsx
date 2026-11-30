import { Text, View } from "react-native";

interface ChildProps {
  category: string;
}

const CategoryBadge = ({ category }: ChildProps) => {
  return (
    <View className="flex self-start justify-center bg-primary/25 p-2 rounded-md border border-primary">
      <Text className="text-primary text-[8px]">{category}</Text>
    </View>
  );
};

export default CategoryBadge;
