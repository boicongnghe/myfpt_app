// ============================================================
// widgets/UpdatesList.js — Nhom tinh nang "NEWS" (Tin tuc & Cap nhat)
//
// Hien thi cac kenh tin tuc va cong nhan thanh tich noi bo:
//   1. NEWS     : tong hop tin tuc moi nhat va su kien noi bat trong cong ty
//   2. Star Ave : cong nhan thanh tich xuat sac trong don vi hoac toan FPT
//
// Cau truc render giong voi JobTasks va ToolsList.
// ============================================================

import React from "react";
import { View, Text, StyleSheet, Image } from "react-native";

const UpdatesList = () => {
  // Danh sach cac kenh tin tuc noi bo
  const newsItems = [
    {
      itemId: "1",
      name: "NEWS",
      description: "A collection of latest news and notable events around the company",
      iconSource: require("../assets/icon_news.png"),
    },
    {
      itemId: "2",
      name: "Star Ave",
      description: "Recognise notable achievements within a business unit or within FPT",
      iconSource: require("../assets/icon_star_ave.png"),
    },
  ];

  // Render mot hang item; item cuoi khong co duong ke
  const renderNewsItem = (item, idx) => {
    const isLastItem = idx === newsItems.length - 1;

    return (
      <View key={item.itemId}>
        <View style={updateStyles.card}>
          {/* Icon dai dien kenh tin tuc */}
          <Image source={item.iconSource} style={updateStyles.thumbnail} />
          <View style={updateStyles.content}>
            <Text style={updateStyles.title}>{item.name}</Text>
            <Text style={updateStyles.description}>{item.description}</Text>
          </View>
        </View>
        {/* Duong ke: an o item cuoi */}
        {!isLastItem && <View style={updateStyles.separator} />}
      </View>
    );
  };

  return (
    <View>
      {/* Tieu de section: chu hoa, nen xam nhat */}
      <Text style={updateStyles.sectionTitle}>NEWS</Text>
      {newsItems.map(renderNewsItem)}
    </View>
  );
};

const updateStyles = StyleSheet.create({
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

export default UpdatesList;
