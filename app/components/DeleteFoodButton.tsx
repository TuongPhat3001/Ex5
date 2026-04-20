import React from "react";
import { Alert, TouchableOpacity, Text, StyleSheet } from "react-native";
import {MaterialCommunityIcons} from '@expo/vector-icons';

interface DeleteFoodButtonProps {
  id: string;
  name: string;
  onDelete: (id: string) => void;
}

export default function DeleteFoodButton({ id, name, onDelete }: DeleteFoodButtonProps) {
  const handleDelete = () => {
    Alert.alert("Xóa món ăn", `Bạn có chắc muốn xóa ${name}?`, [
      { text: "Hủy", style: "cancel" },
      {
        text: "Xóa",
        style: "destructive",
        onPress: () => onDelete(id),
      },
    ]);
  };

  return (
    <TouchableOpacity style={styles.deleteButton} onPress={handleDelete}>
      <MaterialCommunityIcons name="trash-can-outline" size={35} color={"white"} />
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  deleteButton: {
    backgroundColor: "#ff3b30",
    justifyContent: "center",
    alignItems: "center",
    width: 80,
  },
});