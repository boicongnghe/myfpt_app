// ============================================================
// widgets/JobTasks.js — Nhom tinh nang "WORK" (Cong viec)
//
// Hien thi danh sach cac tinh nang lien quan den quan ly cong viec:
//   1. Approve Now  : duyet / tu choi yeu cau cap duoi
//   2. Reward       : gui loi cam on / tang Gold cho dong nghiep
//   3. Discipline   : gui canh bao vi pham quy tac ung xu
//   4. Learning     : xem va dang ky khoa hoc, check-in, gui phan hoi
//   5. My Tasks     : xem danh sach nhiem vu ca nhan
//
// Moi item duoc render boi renderTaskItem:
//   - Icon vuong tron ben trai (50x50)
//   - Ten + mo ta ben phai
//   - Duong ke ngang giua cac item (tru item cuoi)
// ============================================================

import React from "react";
import { View, Text, StyleSheet, Image } from "react-native";

const JobTasks = () => {
  // Danh sach tinh nang cong viec; co the chuyen thanh prop hoac fetch tu API sau nay
  const taskItems = [
    {
      itemId: "1",
      name: "Approve Now",
      description:
        "Notify managers of pending requests and allow managers to approve/reject requests from internal tools",
      iconSource: require("../assets/icon_approve.png"),
    },
    {
      itemId: "2",
      name: "Reward",
      description:
        "Send colleagues a thank you note or reward Gold for exceptional contribution",
      iconSource: require("../assets/icon_reward.png"),
    },
    {
      itemId: "3",
      name: "Discipline",
      description:
        "Send a discipline warning to subordinates for violation of codes of conduct",
      iconSource: require("../assets/icon_discipline.png"),
    },
    {
      itemId: "4",
      name: "Learning",
      description:
        "View a list of mandatory, registered and suggested learning courses; check-in and send feedback for each course",
      iconSource: require("../assets/icon_learn.png"),
    },
    {
      itemId: "5",
      name: "My Tasks",
      description: "", // Mo ta dang trong; se bo sung khi co thong tin chinh thuc
      iconSource: require("../assets/icon_task.png"),
    },
  ];

  // Render mot hang item
  // - isLastItem: khong ve duong ke sau item cuoi de tranh double-line voi section tiep theo
  const renderTaskItem = (item, idx) => {
    const isLastItem = idx === taskItems.length - 1;

    return (
      <View key={item.itemId}>
        <View style={taskStyles.card}>
          {/* Icon minh hoa tinh nang, hinh tron */}
          <Image source={item.iconSource} style={taskStyles.thumbnail} />
          <View style={taskStyles.content}>
            <Text style={taskStyles.title}>{item.name}</Text>
            <Text style={taskStyles.description}>{item.description}</Text>
          </View>
        </View>
        {/* Duong phan cach ngang: an o item cuoi */}
        {!isLastItem && <View style={taskStyles.separator} />}
      </View>
    );
  };

  return (
    <View>
      {/* Tieu de section: nen xam nhat de phan biet voi noi dung */}
      <Text style={taskStyles.sectionTitle}>WORK</Text>
      {taskItems.map(renderTaskItem)}
    </View>
  );
};

const taskStyles = StyleSheet.create({
  // Tieu de section: chu hoa, nen xam nhat, padding ngang theo man hinh
  sectionTitle: {
    marginBottom: 12,
    color: "black",
    backgroundColor: "#F1F3F4",
    paddingVertical: 5,
    paddingHorizontal: 16,
  },

  // The noi dung: nen trang, bo goc mem, layout ngang
  card: {
    backgroundColor: "#fff",
    padding: 16,
    borderRadius: 12,
    flexDirection: "row",
  },

  content: {
    flex: 1, // Chiem phan khong gian con lai sau icon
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

  // Icon: hinh tron 50x50, cach noi dung 12px
  thumbnail: {
    width: 50,
    height: 50,
    borderRadius: 50,
    marginRight: 12,
  },

  // Duong ke 1px ngang, thut vao 16px hai ben de tao cam giac "card lien ket"
  separator: {
    height: 1,
    backgroundColor: "#E5E7EB",
    marginHorizontal: 16,
  },
});

export default JobTasks;
