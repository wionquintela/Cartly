import { Dispatch, SetStateAction } from "react";
import { Modal, Pressable, Text, View } from "react-native";

interface AlertModalProps {
  title: string;
  subtitle: string;
  buttonText: string;
  showModal: boolean;
  setShowModal: Dispatch<SetStateAction<boolean>>;
}

interface DecisionModalProps extends AlertModalProps {
  decisionFunction: () => Promise<void> | void;
}

export const AlertModal = ({
  title,
  subtitle,
  buttonText,
  showModal,
  setShowModal,
}: AlertModalProps) => {
  return (
    <Modal
      animationType="fade"
      visible={showModal}
      transparent={true}
      onRequestClose={() => {
        setShowModal(!showModal);
      }}
    >
      <View className="flex-1 justify-center items-center bg-black/50">
        <View className="flex flex-col border border-base-content/25 bg-base-100 pt-8 shadow-lg m-5 rounded-lg overflow-hidden w-4/5">
          <View className="flex justify-center items-center px-8 pb-6">
            <Text className="text-lg font-bold text-base-content">{title}</Text>
            <Text className="text-center text-sm text-base-content/75 mt-2">
              {subtitle}
            </Text>
          </View>
          <Pressable
            className="bg-neutral py-4 items-center justify-center"
            onPress={() => setShowModal(false)}
          >
            <Text className="text-white font-bold">{buttonText}</Text>
          </Pressable>
        </View>
      </View>
    </Modal>
  );
};

export const DecisionModal = ({
  title,
  subtitle,
  buttonText,
  showModal,
  setShowModal,
  decisionFunction,
}: DecisionModalProps) => {
  return (
    <Modal
      animationType="fade"
      visible={showModal}
      transparent={true}
      onRequestClose={() => {
        setShowModal(!showModal);
      }}
    >
      <View className="flex-1 justify-center items-center bg-black/50">
        <View className="flex flex-col border border-base-content/25 bg-base-100 pt-8 shadow-lg m-5 rounded-lg overflow-hidden w-4/5">
          <View className="flex justify-center items-center px-8 pb-6">
            <Text className="text-lg font-bold text-base-content">{title}</Text>
            <Text className="text-center text-sm text-base-content/75 mt-2">
              {subtitle}
            </Text>
          </View>
          <View className="flex flex-row">
            <Pressable
              className="w-1/2 bg-neutral py-4 items-center justify-center"
              onPress={() => setShowModal(false)}
            >
              <Text className="text-white font-bold">Close</Text>
            </Pressable>
            <Pressable
              className="w-1/2 bg-primary py-4 items-center justify-center"
              onPress={() => {
                setShowModal(false);
                decisionFunction();
              }}
            >
              <Text className="text-white font-bold">{buttonText}</Text>
            </Pressable>
          </View>
        </View>
      </View>
    </Modal>
  );
};
