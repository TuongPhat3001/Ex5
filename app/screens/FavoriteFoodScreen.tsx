import React, { useCallback, useState } from "react";
import { FlatList, RefreshControl, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import FavoriteFoodItem, { FoodItem } from "../components/FavoriteFoodItem";
import ListItemSeparator from "../components/ListItemSeparator";

export default function FavoriteFoodsScreen() {
  const [foods, setFoods] = useState<FoodItem[]>([
    {
      id: "1",
      name: "hủ tiếu",
      description:
        "Hủ tiếu là món ăn đường phố nổi tiếng Việt Nam, với nước dùng trong, thịt nạc và rau sống.",
      image:
        "https://tse1.mm.bing.net/th/id/OIP.MDLiy2LLbc1IUlk8f-ZBzgHaGt?pid=Api&h=220&P=0",
    },
    {
      id: "2",
      name: "Bánh mì",
      description:
        "Bánh mì thịt nướng pate, giòn tan, là món ăn đường phố nổi tiếng Việt Nam.",
      image:
        "https://tse4.mm.bing.net/th/id/OIP.VOdALvfLLeknjEM4J4N5nQHaFj?pid=Api&h=220&P=0",
    },
    {
      id: "3",
      name: "Cơm sườn",
      description: "Cơm sườn nướng, chả trứng, bì, ăn kèm nước mắm chua ngọt.",
      image:
        "https://tse4.mm.bing.net/th/id/OIP.yLDdvZNyI_a876RPw5VX6QHaEL?pid=Api&h=220&P=0",
    },
    {
      id: "4",
      name: "Phở bò",
      description:
        "Phở bò truyền thống Hà Nội với nước dùng thơm ngon, ăn kèm rau thơm và chanh.",
      image:
        "https://tse1.mm.bing.net/th/id/OIP.JH7xB0MYfMVDnZH6hxddxQHaEK?pid=Api&h=220&P=0",
    },
    {
      id: "5",
      name: "Gỏi cuốn",
      description:
        "Gỏi cuốn tươi mát với tôm, thịt, rau sống và bún, chấm nước mắm.",
      image:
        "https://tse1.mm.bing.net/th/id/OIP.pcPOJBp445RmtWTEEMZv4wHaFj?pid=Api&h=220&P=0",
    },
  ]);

  const [refreshing, setRefreshing] = useState(false);

  const handlePress = (id: string) => {
    const item = foods.find((food) => food.id === id);
    if (item) {
      console.log("Chọn món ăn:", item.name);
    }
  };

  const handleDelete = useCallback((id: string) => {
    setFoods((prev) => prev.filter((food) => food.id !== id));
  }, []);

  const onRefresh = useCallback(() => {
    setRefreshing(true);
    setTimeout(() => {
      setRefreshing(false);
    }, 1500);
  }, []);

  const renderItem = ({ item }: { item: FoodItem }) => (
    <FavoriteFoodItem
      item={item}
      onDelete={handleDelete}
      onPress={handlePress}
    />
  );

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        <Text style={styles.title}>Món ăn yêu thích</Text>

        <FlatList
          data={foods}
          keyExtractor={(item) => item.id}
          renderItem={renderItem}
          ItemSeparatorComponent={ListItemSeparator}
          refreshControl={
            <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
          }
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.listContent}
        />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#f8f9fa",
  },
  container: {
    flex: 1,
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    padding: 16,
    backgroundColor: "#fff",
    borderBottomWidth: 1,
    borderBottomColor: "#e0e0e0",
  },
  listContent: {
    paddingBottom: 20,
  },
});
