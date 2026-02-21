import { View, Text } from "react-native";
import { useQuery } from "@tanstack/react-query";
import { fetchHello } from "../lib/api";

export default function HomeScreen() {
  const { data, error, isLoading } = useQuery({
    queryKey: ["hello"],
    queryFn: fetchHello,
  });

  return (
    <View className="flex-1 justify-center items-center">
      {isLoading ? (
        <Text className="text-gray-500">Loading...</Text>
      ) : error ? (
        <Text className="text-red-500">Error: {error.message}</Text>
      ) : data ? (
        <>
          <Text className="text-2xl font-bold mb-2">{data.message}</Text>
          <Text className="text-sm text-gray-500">{data.timestamp}</Text>
        </>
      ) : null}
    </View>
  );
}
