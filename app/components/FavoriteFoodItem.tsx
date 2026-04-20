import React from "react";
import {
    Alert,
    Image,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from "react-native";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import Swipeable from "react-native-gesture-handler/ReanimatedSwipeable";
import DeleteFoodButton from "./DeleteFoodButton";

export interface FoodItem {
  id: string;
  name: string;
  description: string;
  image: string;
}

interface FavoriteFoodItemProps {
  item: FoodItem;
  onDelete: (id: string) => void;
  onPress: (id: string) => void;
}

export default function FavoriteFoodItem({
  item,
  onDelete,
  onPress,
}: FavoriteFoodItemProps) {
  const renderRightActions = () => {
    return <DeleteFoodButton id={item.id} name={item.name} onDelete={onDelete} />;
  };

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <Swipeable
        renderRightActions={renderRightActions}
        rightThreshold={40}
        overshootRight={false}>
        <TouchableOpacity
          style={styles.container}
          onPress={() => onPress(item.id)}
          activeOpacity={0.7}>
          <Image source={{ uri: item.image }} style={styles.image} />
          <View style={styles.info}>
            <Text style={styles.name}>{item.name}</Text>
            <Text style={styles.description} numberOfLines={2}>
              {item.description}
            </Text>
          </View>
        </TouchableOpacity>
      </Swipeable>
    </GestureHandlerRootView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    padding: 16,
    backgroundColor: "#fff",
    alignItems: "center",
  },
  image: {
    width: 80,
    height: 80,
    borderRadius: 8,
    marginRight: 16,
  },
  info: { flex: 1 },
  name: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 4,
  },
  description: {
    fontSize: 14,
    color: "#666",
  },
  deleteButton: {
    backgroundColor: "#ff3b30",
    justifyContent: "center",
    alignItems: "center",
    width: 80,
  },
  deleteText: {
    color: "#fff",
    fontWeight: "600",
    fontSize: 16,
  },
});
