// ============================================================
// screens/ApplicationList.js — Man hinh "All Apps"
//
// Hien thi toan bo cac tinh nang cua ung dung duoc nhom thanh cac phan:
//   - WORK      : cac nhiem vu cong viec (JobTasks)
//   - UTILITIES : cong cu ho tro (ToolsList)
//   - NEWS      : tin tuc va cap nhat (UpdatesList)
//   - WIKI      : kien thuc noi bo (KnowledgeList)
//   - GAME      : giai tri (EntertainmentList)
//
// Layout:
//   container
//   ├── TopBar      (thanh tim kiem co dinh phia tren)
//   └── ScrollView  (cuon doc, an scroll indicator)
//       ├── "All Apps" heading
//       ├── JobTasks
//       ├── ToolsList
//       ├── UpdatesList
//       ├── KnowledgeList
//       └── EntertainmentList
// ============================================================

import React from "react";
import { ScrollView, StyleSheet, Text, View } from "react-native";
import JobTasks from "../widgets/JobTasks";
import ToolsList from "../widgets/ToolsList";
import UpdatesList from "../widgets/UpdatesList";
import KnowledgeList from "../widgets/KnowledgeList";
import EntertainmentList from "../widgets/EntertainmentList";
import TopBar from "../widgets/TopBar";

const ApplicationList = () => {
  return (
    // container chiem toan bo khong gian con lai sau NavigationTabs
    <View style={screenStyles.container}>
      {/* TopBar co dinh o tren, khong cuon cung ScrollView */}
      <TopBar />

      {/* ScrollView an scroll indicator de giao dien gon gang hon */}
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Tieu de chinh cua man hinh */}
        <Text style={screenStyles.heading}>All Apps</Text>

        {/* Cac nhom tinh nang duoc render theo thu tu: cong viec -> cong cu -> tin tuc -> wiki -> game */}
        <JobTasks />
        <ToolsList />
        <UpdatesList />
        <KnowledgeList />
        <EntertainmentList />
      </ScrollView>
    </View>
  );
};

const screenStyles = StyleSheet.create({
  container: {
    flex: 1,               // Chiem phan khong gian con lai sau NavigationTabs
    backgroundColor: "white",
  },
  heading: {
    fontSize: 24,
    fontWeight: "bold",
    paddingBottom: 20,
    paddingTop: 10,
    paddingHorizontal: 16,
  },
});

export default ApplicationList;
