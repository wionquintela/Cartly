import { Check, Clock, Layers } from "lucide-react-native";
import { cssInterop } from "nativewind";
import { Text, View } from "react-native";

[Check, Clock, Layers].forEach((Icon) => {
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
  style: string;
  icon: string;
  title: string;
  total: number;
}

const InsightCard = ({ style, title, total }: ChildProps) => {
  let icon;
  switch (title) {
    case "PENDING":
      icon = <Clock className="text-white" size={20} />;
      break;
    case "COMPLETED":
      icon = <Check className="text-white" size={20} />;
      break;
    case "TOTAL":
      icon = <Layers className="text-white" size={20} />;
      break;
    default:
      icon = null;
  }
  return (
    <View className={style}>
      {/*use self-start to not stretch flex-1 children*/}
      <View className="my-1 p-2 self-start rounded-xl bg-primary/15">
        {icon}
      </View>
      <View className="mt-2 mb-1">
        <Text className="text-xs text-base-content/75">{title}</Text>
      </View>
      <View>
        <Text className="text-2xl text-base-content font-extrabold">
          {total}
        </Text>
      </View>
    </View>
  );
};

export default InsightCard;
