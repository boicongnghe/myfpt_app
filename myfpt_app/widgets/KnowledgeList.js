// ============================================================
// widgets/KnowledgeList.js — Nhom tinh nang "WIKI" (Kien thuc noi bo)
//
// Hien thi cac tinh nang tra cuu thong tin nhan vien va kien thuc cong ty.
// Hien tai co 1 muc; co the mo rong them cac bai viet wiki sau nay.
//
//   1. Employee Info : thong tin co ban, khong mat ve nhan vien
//                      (ten, gioi tinh, phong ban, v.v.)
// ============================================================

import React from "react";
import { View, Text, StyleSheet, Image } from "react-native";

const KnowledgeList = () => {
  // Danh sach cac muc wiki; hien tai chi co 1 muc nhung cau truc san sang mo rong
  const wikiItems = [
    {
      itemId: "1",
      name: "Employee Info",
      description:
        "Basic, non-confidential employee information (name, gender, department, etc.)",
      iconSource: require("../assets/icon_employee_info.png"),
    },
  ];

  // Render mot hang wiki item; isLastItem de an duong ke cuoi
  const renderWikiItem = (item, idx) => {
    const isLastItem = idx === wikiItems.length - 1;

    return (
      <View key={item.itemId}>
        <View style={knowledgeStyles.card}>
          {/* Icon dai dien muc wiki */}
          <Image source={item.iconSource} style={knowledgeStyles.thumbnail} />
          <View style={knowledgeStyles.content}>
            <Text style={knowledgeStyles.title}>{item.name}</Text>
            <Text style={knowledgeStyles.description}>{item.description}</Text>
          </View>
        </View>
        {/* Duong ke: an o item cuoi */}
        {!isLastItem && <View style={knowledgeStyles.separator} />}
      </View>
    );
  };

  return (
    <View>
      {/* Tieu de section WIKI */}
      <Text style={knowledgeStyles.sectionTitle}>WIKI</Text>
      {wikiItems.map(renderWikiItem)}
    </View>
  );
};

const knowledgeStyles = StyleSheet.create({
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

export default KnowledgeList;
