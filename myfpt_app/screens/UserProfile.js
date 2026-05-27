// ============================================================
// screens/UserProfile.js — Man hinh thong tin ca nhan
//
// Cau truc giao dien (tu tren xuong):
//   container (ScrollView)
//   ├── ImageBackground   : anh nen header mau xanh
//   ├── avatarWrapper     : avatar chu cai + nut camera upload (chong len header -50px)
//   ├── userName          : ten day du va ma nhan vien
//   ├── userRole          : chuc danh / bo phan
//   ├── menuContainer     : danh sach menu (My Profile, Settings, Support, FAQ, Admin, Logout)
//   └── footerText x2     : phien ban app va ban quyen
//
// Luu y:
//   - Du lieu user (ten, chuc danh) dang duoc hardcode; can thay bang Context/API sau
//   - Icon camera dung SVG noi tuyen vi khong co file icon rieng
//   - Menu "Logout" khong hien mui ten (Ionicons chevron-forward) de phan biet voi cac menu khac
// ============================================================

import React from "react";
import {
  View,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
  ImageBackground,
  ScrollView,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { SvgXml } from "react-native-svg";

// SVG icon camera upload duoc nhung truc tiep vi khong co file .svg rieng
// Hien thi icon may anh tron de nguoi dung nhan upload anh dai dien
const cameraUploadIconSvg = `<svg id="vector" xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 32 32"><defs><clipPath id="clip_path_0"><path d="M7,7h18v18h-18z"/></clipPath></defs><path fill="#8b8b8b" d="M16,16m-16,0a16,16 0,1 1,32 0a16,16 0,1 1,-32 0" stroke="#000000" stroke-opacity="0" stroke-width="1" id="path_0"/><path fill="#000000" d="M16,16m-15.5,0a15.5,15.5 0,1 1,31 0a15.5,15.5 0,1 1,-31 0" fill-opacity="0" stroke="#fff" stroke-width="1" id="path_1"/><g id="g_0"><path fill="#fff" d="M24.221,23.11L7.778,23.11A0.778,0.778 0,0 1,7 22.331v-10.1A0.778,0.778 0,0 1,7.778 11.45L11.387,11.45l1.827,-1.944c0.139,-0.144 0.247,-0.261 0.387,-0.261h4.666c0.144,0 0.247,0.117 0.387,0.261L20.482,11.45h3.74a0.778,0.778 0,0 1,0.778 0.774v10.1A0.778,0.778 0,0 1,24.221 23.11ZM16,12.976a4.266,4.266 0,1 0,4.23 4.3v-0.036A4.248,4.248 0,0 0,16 12.976ZM22.61,12.985a0.8,0.8 0,1 0,0.788 0.81v-0.014a0.792,0.792 0,0 0,-0.783 -0.8ZM16,19.906a2.66,2.66 0,1 1,2.646 -2.678s0,0.009 0,0.013A2.655,2.655 0,0 1,16 19.906Z" clip-path="url(#clip_path_0)"/></g></svg>`;

const UserProfile = () => {
  // Danh sach cac muc menu trong trang ca nhan
  // menuId dung lam key khi render, menuIcon la anh local require(...)
  const profileMenus = [
    {
      menuId: 1,
      menuTitle: "My Profile",
      menuIcon: require("../assets/icon_me.png"),
    },
    {
      menuId: 2,
      menuTitle: "Settings",
      menuIcon: require("../assets/icon_setting.png"),
    },
    {
      menuId: 3,
      menuTitle: "Support",
      menuIcon: require("../assets/icon_support.png"),
    },
    {
      menuId: 4,
      menuTitle: "FAQ",
      menuIcon: require("../assets/icon_help.png"),
    },
    {
      menuId: 5,
      menuTitle: "Admin",
      menuIcon: require("../assets/icon_admin.png"),
    },
    {
      menuId: 6,
      menuTitle: "Logout",
      menuIcon: require("../assets/icon_logout.png"),
    },
  ];

  // Render mot hang menu
  // - Item cuoi khong co duong ke bottom (lastMenuItem)
  // - "Logout" khong hien mui ten de phan biet day la hanh dong, khong phai trang con
  const renderMenu = (item, idx) => {
    const isLastMenu = idx === profileMenus.length - 1;
    const showArrow = item.menuTitle !== "Logout";

    return (
      <TouchableOpacity
        key={item.menuId}
        style={[profileStyles.menuItem, isLastMenu && profileStyles.lastMenuItem]}
        activeOpacity={0.7}
      >
        {/* Phan ben trai: icon + ten menu */}
        <View style={profileStyles.menuLeft}>
          <Image source={item.menuIcon} style={profileStyles.icon} />
          <Text style={profileStyles.menuTitle}>{item.menuTitle}</Text>
        </View>

        {/* Mui ten chi hien voi cac menu co man hinh con (tru Logout) */}
        {showArrow && <Ionicons name="chevron-forward" size={18} color="#9AA0A6" />}
      </TouchableOpacity>
    );
  };

  return (
    <View style={profileStyles.container}>
      <ScrollView
        style={profileStyles.scrollView}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={profileStyles.scrollContent}
      >
        {/* Anh nen header: hien thi anh phong canh phia sau khu vuc avatar */}
        <ImageBackground
          source={require("../bottom_navigation_icon/icon_back.jpg")}
          style={profileStyles.headerBackground}
          resizeMode="cover"
        />

        {/* avatarWrapper dung marginTop am de avatar "chong" len header mot nua */}
        <View style={profileStyles.avatarWrapper}>
          <View style={profileStyles.avatarContainer}>
            {/* Chu "T" la chu cai dau ten, thay the khi chua co anh upload */}
            <View style={profileStyles.avatarCircle}>
              <Text style={profileStyles.avatarLetter}>T</Text>
            </View>

            {/* Nut camera nam goc duoi phai cua avatar, vi tri tuyet doi */}
            <TouchableOpacity style={profileStyles.cameraButton} activeOpacity={0.7}>
              <SvgXml xml={cameraUploadIconSvg} width={28} height={28} />
            </TouchableOpacity>
          </View>
        </View>

        {/* Ten day du va ma nhan vien — TODO: lay tu API/Context thay vi hardcode */}
        <Text style={profileStyles.userName}>Vuong Giang Truong (TRUONGVGK18)</Text>
        {/* Chuc danh / bo phan */}
        <Text style={profileStyles.userRole}>(BM SE)</Text>

        {/* Danh sach menu ca nhan */}
        <View style={profileStyles.menuContainer}>
          {profileMenus.map(renderMenu)}
        </View>

        {/* Footer: phien ban app va thong tin ban quyen */}
        <Text style={profileStyles.footerText}>myFPT Version 5.9.24</Text>
        <Text style={profileStyles.footerText}>Copyright © FPT Software 2021</Text>
      </ScrollView>
    </View>
  );
};

const profileStyles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFF",
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    alignItems: "center",     // Can giua theo chieu ngang
    paddingHorizontal: 16,
    paddingBottom: 20,
  },

  // Anh nen header phia tren avatar
  headerBackground: {
    backgroundColor: "#13a9e4", // Mau du phong neu anh loi
    borderRadius: 5,
    marginTop: 50,
    paddingTop: 50,
    paddingBottom: 70,
    width: "100%",
  },

  // marginTop am de avatar truot len che mot phan header
  avatarWrapper: {
    marginTop: -50,
    alignItems: "center",
  },

  // Vong tron avatar: nen xanh nhat, vien trang day 4px
  avatarCircle: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: "#E3F2FD",
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 4,
    borderColor: "#fff",
  },

  // Chu cai dai dien, mau xanh primary
  avatarLetter: {
    fontSize: 40,
    fontWeight: "bold",
    color: "#1A73E8",
  },

  userName: {
    marginTop: 12,
    fontSize: 16,
    fontWeight: "600",
    color: "#202124",
  },

  userRole: {
    fontSize: 13,
    color: "#5F6368",
    marginBottom: 16,
  },

  menuContainer: {
    width: "100%",
    backgroundColor: "#fff",
    borderRadius: 12,
    paddingBottom: 20,
  },

  menuItem: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: "#E5E7EB",
  },

  // Item cuoi khong co duong ke de tranh double border voi container
  lastMenuItem: {
    borderBottomWidth: 0,
  },

  menuLeft: {
    flexDirection: "row",
    alignItems: "center",
  },

  menuTitle: {
    marginLeft: 12,
    fontSize: 15,
    color: "#202124",
  },

  footerText: {
    marginTop: 12,
    fontSize: 11,
    color: "#9AA0A6",
  },

  // Icon menu: kich thuoc co dinh 40x40
  icon: {
    width: 40,
    height: 40,
  },

  // Container tuong doi de dat nut camera vi tri tuyet doi
  avatarContainer: {
    position: "relative",
  },

  // Nut camera: hinh tron nho, nam goc duoi phai cua avatar
  cameraButton: {
    position: "absolute",
    bottom: 0,
    right: 0,
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: "#fff",
    justifyContent: "center",
    alignItems: "center",
  },
});

export default UserProfile;
