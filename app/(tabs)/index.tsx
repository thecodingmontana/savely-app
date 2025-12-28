import { Button } from "heroui-native";
import { Text, View } from "react-native";

export default function HomeScreen() {
  return (
    <View className="flex-1 justify-center items-center bg-background">
      <Text className="text-2xl font-bold text-red-500">
        Welcome to Savely!
      </Text>
      <Button onPress={() => console.log("Pressed!")}>Get Started</Button>
    </View>
  );
}
