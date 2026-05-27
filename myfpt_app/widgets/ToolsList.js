// ============================================================
// widgets/ToolsList.js — Nhom tinh nang "UTILITIES" (Cong cu ho tro)
//
// Hien thi cac cong cu phuc loi va ho tro nhan vien:
//   1. FPT Care   : he thong cham soc suc khoe nhan vien FPT
//   2. Events     : dang ky, check-in/out va gui phan hoi su kien cong ty
//   3. Survey     : thuc hien va thu thap phan hoi khao sat noi bo
//   4. FPT Dating : tinh nang ket ban / hen ho noi bo FPT
//   5. Payslip    : xem phieu luong hang thang
//   6. Birthday   : gui loi chuc mung sinh nhat dong nghiep
//
// Cau truc render giong voi JobTasks:
//   - Icon tron 50x50 + Ten + Mo ta
//   - Duong ke ngang giua cac item (tru item cuoi)
// ============================================================

import React from "react";
import { View, Text, StyleSheet, Image } from "react-native";

const ToolsList = () => {
  // Danh sach cong cu ho tro; mo ta ngan gon giup nguoi dung hieu nhanh chuc nang
  const utilityItems = [
    {
      itemId: "1",
      name: "FPT Care",
      description: "FPT Care",
      iconSource: require("../assets/icon_care.png"),
    },
    {
      itemId: "2",
      name: "Events",
      description:
        "Register, check-in, check-out, send feedback to company events and programs",
      iconSource: require("../assets/icon_event.png"),
    },
    {
      itemId: "3",
      name: "Survey",
      description:
        "Conduct and collect responses for company-wide or department-wide surveys",
      iconSource: require("../assets/icon_survey.png"),
    },
    {
      itemId: "4",
      name: "FPT Dating",
      description: "Dating feature.",
      iconSource: require("../assets/icon_dating.png"),
    },
    {
      itemId: "5",
      name: "Payslip",
      description: "Payslip",
      iconSource: require("../assets/icon_payslip.png"),
    },
    {
      itemId: "6",
      name: "Birthday",
      description:
        "Your birthday is a special moment. We're very happy to send the best wishes for you. Colleagues can send you birthday wishes on myFPT.",
      iconSource: require("../assets/icon_birthday.png"),
    },
  ];

  // Render mot hang item; isLastItem de an duong ke cuoi
  const renderUtilityItem = (item, idx) => {
    const isLastItem = idx === utilityItems.length - 1;

    return (
      <View key={item.itemId}>
        <View style={toolStyles.card}>
          {/* Icon minh hoa cong cu */}
          <Image source={item.iconSource} style={toolStyles.thumbnail} />
          <View style={toolStyles.content}>
            <Text style={toolStyles.title}>{item.name}</Text>
            <Text style={toolStyles.description}>{item.description}</Text>
          </View>
        </View>
        {/* Duong ke phan cach: an o item cuoi */}
        {!isLastItem && <View style={toolStyles.separator} />}
      </View>
    );
  };

  return (
    <View>
      {/* Tieu de section phan biet voi nhom WORK */}
      <Text style={toolStyles.sectionTitle}>UTILITIES</Text>
      {utilityItems.map(renderUtilityItem)}
    </View>
  );
};

const toolStyles = StyleSheet.create({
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
  // Icon tron: borderRadius bang nua width/height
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

export default ToolsList;
