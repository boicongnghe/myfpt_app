// ============================================================
// widgets/TopBar.js — Thanh tìm kiếm co dinh phia tren man hinh All Apps
//
// Bao gom:
//   - O tim kiem: icon kinh lup (Ionicons) + TextInput
//   - Nut loc luoi (icon_grid): de loc hoac sap xep danh sach tinh nang
//
// Luu y: TextInput hien chua co state hay handler; can bo sung khi tich hop logic tim kiem
// ============================================================

import React from "react";
import { StyleSheet, TextInput, View, TouchableOpacity, Image } from "react-native";
import { Ionicons } from "@expo/vector-icons";

const TopBar = () => {
  // Require icon o day de tranh goi lai moi lan render
  const gridIcon = require("../assets/icon_grid.png");

  return (
    // Container chinh: padding tren de tranh thanh trang thai dien thoai
    <View style={headerStyles.container}>
      {/* O tim kiem: nen xam nhat, icon kinh lup ben trai */}
      <View style={headerStyles.searchWrapper}>
        <Ionicons name="search" size={20} color="gray" style={headerStyles.searchIcon} />
        <TextInput
          placeholder="Type feature's name"
          style={headerStyles.input}
          placeholderTextColor="#9AA0A6"
          // TODO: bo sung onChangeText va value khi tich hop logic loc tinh nang
        />
      </View>

      {/* Nut luoi: mo man hinh loc hoac sap xep (chua co action) */}
      <TouchableOpacity style={headerStyles.gridWrapper}>
        <Image source={gridIcon} style={headerStyles.gridIcon} />
      </TouchableOpacity>
    </View>
  );
};

const headerStyles = StyleSheet.create({
  container: {
    paddingTop: 40,            // Tranh status bar cua dien thoai
    paddingBottom: 10,
    paddingHorizontal: 15,
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#fff",
    borderBottomWidth: 1,
    borderColor: "#fff",       // Duong ke trang (vo hinh), giu khoang cach voi noi dung ben duoi
  },

  // Khung o tim kiem: chiem phan lon chieu rong, nen xam nhat
  searchWrapper: {
    flex: 1,
    height: 35,
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#F1F3F4",
    borderRadius: 5,
    paddingHorizontal: 12,
  },

  searchIcon: {
    marginRight: 8,            // Khoang cach giua icon va o nhap lieu
  },

  input: {
    flex: 1,
    fontSize: 14,
    color: "#202124",
  },

  // Nut luoi: kich thuoc co dinh 24x24, canh le trai so voi o tim kiem
  gridWrapper: {
    width: 24,
    height: 24,
    marginLeft: 10,
    alignItems: "center",
    justifyContent: "center",
  },

  gridIcon: {
    width: 24,
    height: 24,
  },
});

export default TopBar;
