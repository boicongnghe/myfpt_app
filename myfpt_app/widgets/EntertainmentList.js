// ============================================================
// widgets/EntertainmentList.js — Nhom tinh nang "GAME" (Giai tri)
//
// Hien thi cac tinh nang giai tri / mini-game trong ung dung.
// Hien tai co 1 muc; co the mo rong them game moi sau nay.
//
//   1. Approve Now : mini-game mo phong duyet yeu cau (dung icon_game.png)
//
// Luu y: ten "Approve Now" o day la tinh nang GAME, khac voi muc cung ten
// trong JobTasks (la cong cu quan ly yeu cau that su).
// ============================================================

import React from "react";
import { View, Text, StyleSheet, Image } from "react-native";

const EntertainmentList = () => {
  // Danh sach cac game/tinh nang giai tri; san sang mo rong
  const gameItems = [
    {
      itemId: "1",
      name: "Approve Now",
      description: "Notify managers of pending requests",
      iconSource: require("../assets/icon_game.png"), // Dung icon_game khac voi JobTasks
    },
  ];

  // Render mot hang game item; isLastItem de an duong ke cuoi
  const renderGameItem = (item, idx) => {
    const isLastItem = idx === gameItems.length - 1;

    return (
      <View key={item.itemId}>
        <View style={entertainmentStyles.card}>
          {/* Icon game */}
          <Image source={item.iconSource} style={entertainmentStyles.thumbnail} />
          <View style={entertainmentStyles.content}>
            <Text style={entertainmentStyles.title}>{item.name}</Text>
            <Text style={entertainmentStyles.description}>{item.description}</Text>
          </View>
        </View>
        {/* Duong ke: an o item cuoi */}
        {!isLastItem && <View style={entertainmentStyles.separator} />}
      </View>
    );
  };

  return (
    <View>
      {/* Tieu de section GAME */}
      <Text style={entertainmentStyles.sectionTitle}>GAME</Text>
      {gameItems.map(renderGameItem)}
    </View>
  );
};

const entertainmentStyles = StyleSheet.create({
  sectionTitle: {
    marginBottom: 12,
    color: "black",
    backgroundColor: "#F1F3F4",
    paddingVertical: 5,
    paddingHorizontal: 16,
  },
  card: {
    backgroundColor: "#fff",
    padding: 16,
    borderRadius: 12,
    flexDirection: "row",
  },
  content: {
    flex: 1,
  },
  title: {
    fontWeight: "600",
    fontSize: 18,
  },
  description: {
    marginTop: 4,
    color: "#666",
    fontSize: 12,
  },
  thumbnail: {
    width: 50,
    height: 50,
    borderRadius: 50,
    marginRight: 12,
  },
  separator: {
    height: 1,
    backgroundColor: "#E5E7EB",
    marginHorizontal: 16,
  },
});

export default EntertainmentList;
