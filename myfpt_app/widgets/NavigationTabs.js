// ============================================================
// widgets/NavigationTabs.js — Thanh dieu huong bottom tab
//
// Props:
//   selectedTab    {string}   tabId dang duoc chon (vd: "allapps", "profile")
//   handleTabChange {Function} callback khi nguoi dung nhan vao mot tab
//
// Cac tab:
//   home | allapps | gold | game | profile
//
// Moi tab co 2 phien ban icon SVG:
//   - icon thuong (mau xam, kich thuoc nho hon)
//   - icon active (nen xanh tron, kich thuoc lon hon)
// Khi tab duoc chon, icon active duoc render va ten tab doi sang mau xanh #185ece
// ============================================================

import React from "react";
import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import { SvgXml } from "react-native-svg";

// ---- SVG icons (noi tuyen vi khong co file .svg rieng) ----

// Home: hinh nha, mau xam khi khong active
const homeIconSvg = `<svg width="22" height="22" viewBox="0 0 22 22" xmlns="http://www.w3.org/2000/svg"><g><path d="M17.705,20.582L4.292,20.582A1.917,1.917 0,0 1,2.375 18.669L2.375,8.822A3.435,3.435 0,0 1,3.391 6.51L9.643,1.942a2.017,2.017 0,0 1,2.714 0l6.251,4.568a3.436,3.436 0,0 1,1.016 2.312v9.847A1.919,1.919 0,0 1,17.705 20.582ZM9.705,10.4a0.5,0.5 0,0 0,-0.5 0.5v4.99a0.5,0.5 0,0 0,0.5 0.5L12.297,16.39a0.5,0.5 0,0 0,0.5 -0.5L12.797,10.901a0.5,0.5 0,0 0,-0.5 -0.5Z" fill="#000000" fill-opacity="0.4"/></g></svg>`;

// Home active: nen tron xanh #185ece, icon trang ben trong
const homeActiveIconSvg = `<svg width="28" height="28" viewBox="0 0 28 28" xmlns="http://www.w3.org/2000/svg"><path d="M14,14m-14,0a14,14 0,1 1,28 0a14,14 0,1 1,-28 0" fill="#185ece" stroke="#000000" stroke-opacity="0" stroke-width="1"/><path d="M14,14m-13.5,0a13.5,13.5 0,1 1,27 0a13.5,13.5 0,1 1,-27 0" fill="#000000" fill-opacity="0" stroke="#fafafa" stroke-width="1"/><g><path d="M18.876,19.969L9.121,19.969A1.4,1.4 0,0 1,7.727 18.577L7.727,11.416A2.5,2.5 0,0 1,8.466 9.73L13.013,6.412a1.467,1.467 0,0 1,1.974 0L19.533,9.73a2.5,2.5 0,0 1,0.739 1.682v7.161A1.4,1.4 0,0 1,18.876 19.969ZM13.193,12.564a0.5,0.5 0,0 0,-0.5 0.5L12.693,16.42a0.5,0.5 0,0 0,0.5 0.5L14.806,16.92a0.5,0.5 0,0 0,0.5 -0.5L15.306,13.064a0.5,0.5 0,0 0,-0.5 -0.5Z" fill="#fff"/></g></svg>`;

// All Apps: icon luoi o, mau xam
const allAppIconSvg = `<svg width="23" height="23" viewBox="0 0 23 23" xmlns="http://www.w3.org/2000/svg"><g><path d="M11.4386,14.936h5.932v1.049h-5.932ZM11.4386,14.936" fill="#8b8b8b"/><path d="M20.0926,4.399L2.6016,4.399A0.583,0.583 0,0 0,2.0186 4.982v14.1a0.583,0.583 0,0 0,0.583 0.583L20.0926,19.665a0.583,0.583 0,0 0,0.583 -0.583v-14.1A0.583,0.583 0,0 0,20.0926 4.399ZM10.2736,16.9819L10.2736,13.791a0.583,0.583 0,0 1,0.583 -0.583h7.1a0.583,0.583 0,0 1,0.583 0.583v3.191a0.583,0.583 0,0 1,-0.583 0.583h-7.1A0.583,0.583 0,0 1,10.2736 16.9819ZM10.2736,16.9819" fill="#8b8b8b"/><path d="M11.1196,3.234l-0.1,-0.552A0.583,0.583 0,0 0,10.4486 2.2L3.8636,2.2A0.583,0.583 0,0 0,3.2866 2.681l-0.1,0.552ZM11.1196,3.234" fill="#8b8b8b"/></g></svg>`;

// All Apps active: nen tron xanh, icon trang
const allAppActiveIconSvg = `<svg width="28" height="28" viewBox="0 0 28 28" xmlns="http://www.w3.org/2000/svg"><path d="M14,14m-14,0a14,14 0,1 1,28 0a14,14 0,1 1,-28 0" fill="#185ece" stroke="#000000" stroke-opacity="0" stroke-width="1"/><path d="M14,14m-13.5,0a13.5,13.5 0,1 1,27 0a13.5,13.5 0,1 1,-27 0" fill="#000000" fill-opacity="0" stroke="#fafafa" stroke-width="1"/><g><path d="M13.981,15.82h3.916v0.692h-3.916ZM13.981,15.82" fill="#fff"/><path d="M19.694,8.865L8.148,8.865A0.385,0.385 0,0 0,7.763 9.249v9.309a0.385,0.385 0,0 0,0.385 0.385L19.694,18.943a0.385,0.385 0,0 0,0.385 -0.385L20.079,9.249A0.385,0.385 0,0 0,19.694 8.865ZM13.212,17.171L13.212,15.065a0.385,0.385 0,0 1,0.385 -0.385h4.685a0.385,0.385 0,0 1,0.385 0.385v2.106a0.385,0.385 0,0 1,-0.385 0.385L13.597,17.556A0.385,0.385 0,0 1,13.212 17.171ZM13.212,17.171" fill="#fff"/><path d="M13.771,8.095 L13.706,7.731A0.385,0.385 0,0 0,13.332 7.413L8.981,7.413a0.385,0.385 0,0 0,-0.379 0.318l-0.064,0.365ZM13.771,8.095" fill="#fff"/></g></svg>`;

// Gold: hinh dong xu, mau xam
const goldIconSvg = `<svg width="22" height="22" viewBox="0 0 22 22" xmlns="http://www.w3.org/2000/svg"><g><path d="M11,11m-11,0a11,11 0,1 1,22 0a11,11 0,1 1,-22 0" fill="#969696"/><path d="M11,11m-8.8,0a8.8,8.8 0,1 1,17.6 0a8.8,8.8 0,1 1,-17.6 0" fill="#969696" stroke="#000000" stroke-opacity="0" stroke-width="1"/><path d="M11,11m-8.3,0a8.3,8.3 0,1 1,16.6 0a8.3,8.3 0,1 1,-16.6 0" fill="#000000" fill-opacity="0" stroke="#fff" stroke-width="1"/><path d="M11,7.333L11,7.333A1.1,1.1 0,0 1,12.1 8.433L12.1,13.566A1.1,1.1 0,0 1,11 14.666L11,14.666A1.1,1.1 0,0 1,9.9 13.566L9.9,8.433A1.1,1.1 0,0 1,11 7.333z" fill="#fafafa"/></g></svg>`;

// Gold active: nen tron xanh, dong xu trang vien xanh
const goldActiveIconSvg = `<svg width="28" height="28" viewBox="0 0 28 28" xmlns="http://www.w3.org/2000/svg"><path d="M14,14m-14,0a14,14 0,1 1,28 0a14,14 0,1 1,-28 0" fill="#185ece" stroke="#000000" stroke-opacity="0" stroke-width="1"/><path d="M14,14m-13.5,0a13.5,13.5 0,1 1,27 0a13.5,13.5 0,1 1,-27 0" fill="#000000" fill-opacity="0" stroke="#fafafa" stroke-width="1"/><g><path d="M14,14m-8,0a8,8 0,1 1,16 0a8,8 0,1 1,-16 0" fill="#fff"/><path d="M14,14m-6.4,0a6.4,6.4 0,1 1,12.8 0a6.4,6.4 0,1 1,-12.8 0" fill="#fff" stroke="#000000" stroke-opacity="0" stroke-width="1"/><path d="M14,14m-5.9,0a5.9,5.9 0,1 1,11.8 0a5.9,5.9 0,1 1,-11.8 0" fill="#000000" fill-opacity="0" stroke="#185ece" stroke-width="1"/><path d="M14,11.333L14,11.333A0.8,0.8 0,0 1,14.8 12.133L14.8,15.866A0.8,0.8 0,0 1,14 16.666L14,16.666A0.8,0.8 0,0 1,13.2 15.866L13.2,12.133A0.8,0.8 0,0 1,14 11.333z" fill="#185ece"/></g></svg>`;

// Game: hinh tay cam, mau xam
const gameIconSvg = `<svg width="24" height="24" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><g><path d="M2.881,20.056c1.064,0 2.325,-0.79 3.856,-2.416a4.761,4.761 0,0 1,3.415 -1.492h3.694a4.761,4.761 0,0 1,3.415 1.492c1.531,1.626 2.792,2.416 3.856,2.416a1.741,1.741 0,0 0,1.605 -1.132,5.353 5.353,0 0,0 0.392,-2.2c0,-3.776 -2.443,-11.04 -6.183,-11.04a3.275,3.275 0,0 0,-2.122 0.677,3.229 3.229,0 0,1 -1.4,0.6c-0.768,0.044 -1.675,0.021 -1.675,0.021L10.729,6.982a3.226,3.226 0,0 1,-1.539 -0.625,3.275 3.275,0 0,0 -2.122,-0.677C3.327,5.684 0.881,12.947 0.881,16.723c0,3.007 1.4,3.332 2,3.332ZM17.21,13.499a0.651,0.651 0,1 1,0.651 -0.651A0.651,0.651 0,0 1,17.21 13.499ZM18.51,10.894a0.651,0.651 0,1 1,-0.651 0.651A0.651,0.651 0,0 1,18.513 10.889ZM17.21,9.594a0.651,0.651 0,1 1,-0.651 0.651A0.651,0.651 0,0 1,17.21 9.589ZM15.91,10.894a0.651,0.651 0,1 1,-0.651 0.651A0.651,0.651 0,0 1,15.907 10.889ZM10.7,10.894h2.605a0.651,0.651 0,1 1,0 1.3L10.697,12.194a0.651,0.651 0,0 1,0 -1.3ZM5.49,10.894h0.651v-0.651a0.651,0.651 0,1 1,1.3 0L7.441,10.889h0.651a0.651,0.651 0,0 1,0 1.3L7.44,12.189v0.651a0.651,0.651 0,1 1,-1.3 0v-0.651L5.487,12.189a0.651,0.651 0,1 1,0 -1.3Z" fill="#000000" fill-opacity="0.4"/></g></svg>`;

// Game active: nen tron xanh, icon tay cam trang
const gameActiveIconSvg = `<svg width="28" height="28" viewBox="0 0 28 28" xmlns="http://www.w3.org/2000/svg"><path d="M14,14m-14,0a14,14 0,1 1,28 0a14,14 0,1 1,-28 0" fill="#185ece" stroke="#000000" stroke-opacity="0" stroke-width="1"/><path d="M14,14m-13.5,0a13.5,13.5 0,1 1,27 0a13.5,13.5 0,1 1,-27 0" fill="#000000" fill-opacity="0" stroke="#fafafa" stroke-width="1"/><g><path d="M7.16,19.042c0.8,0 1.744,-0.592 2.892,-1.812a3.571,3.571 0,0 1,2.561 -1.119L15.385,16.111a3.571,3.571 0,0 1,2.561 1.119c1.148,1.219 2.094,1.812 2.892,1.812a1.305,1.305 0,0 0,1.2 -0.849,4.015 4.015,0 0,0 0.294,-1.651c0,-2.832 -1.832,-8.28 -4.637,-8.28a2.456,2.456 0,0 0,-1.592 0.508A2.421,2.421 0,0 1,15.06 9.224c-0.576,0.033 -1.256,0.015 -1.256,0.015L13.047,9.239A2.419,2.419 0,0 1,11.892 8.768,2.456 2.456,0 0,0 10.3,8.263C7.495,8.263 5.66,13.71 5.66,16.542c0,2.255 1.051,2.5 1.5,2.5ZM17.906,14.125a0.488,0.488 0,1 1,0.488 -0.488A0.488,0.488 0,0 1,17.907 14.124ZM18.883,12.171a0.488,0.488 0,1 1,-0.488 0.488A0.488,0.488 0,0 1,18.884 12.168ZM17.906,11.194a0.488,0.488 0,1 1,-0.488 0.488A0.488,0.488 0,0 1,17.907 11.193ZM16.929,12.171a0.488,0.488 0,1 1,-0.488 0.488A0.488,0.488 0,0 1,16.93 12.168ZM13.021,12.171L14.977,12.171a0.488,0.488 0,1 1,0 0.977L13.023,13.148a0.488,0.488 0,0 1,0 -0.977ZM9.113,12.171h0.488v-0.488a0.488,0.488 0,1 1,0.977 0L10.578,12.168h0.488a0.488,0.488 0,0 1,0 0.977L10.58,13.145v0.488a0.488,0.488 0,0 1,-0.977 0v-0.488L9.115,13.145a0.488,0.488 0,1 1,0 -0.977Z" fill="#fff"/></g></svg>`;

// Profile: hinh nguoi, mau xam
const profileIconSvg = `<svg width="19" height="19" viewBox="0 0 19 19" xmlns="http://www.w3.org/2000/svg"><g><path d="M15.842,12.543a12,12 0,0 0,-12.56 0A2.459,2.459 0,0 0,2.159 14.617v3.521L16.964,18.138L16.964,14.617A2.46,2.46 0,0 0,15.842 12.543Z" fill="#000000" fill-opacity="0.4"/><path d="M12.615,2.129a4.318,4.318 0,1 1,-6.107 0,4.318 4.318,0 0,1 6.107,0" fill="#000000" fill-opacity="0.4"/></g></svg>`;

// Profile active: nen tron xanh, icon nguoi trang
const profileActiveIconSvg = `<svg width="28" height="28" viewBox="0 0 28 28" xmlns="http://www.w3.org/2000/svg"><path d="M14,14m-14,0a14,14 0,1 1,28 0a14,14 0,1 1,-28 0" fill="#185ece" stroke="#000000" stroke-opacity="0" stroke-width="1"/><path d="M14,14m-13.5,0a13.5,13.5 0,1 1,27 0a13.5,13.5 0,1 1,-27 0" fill="#000000" fill-opacity="0" stroke="#fafafa" stroke-width="1"/><g><path d="M19.005,15.902a9.472,9.472 0,0 0,-9.916 0A1.942,1.942 0,0 0,8.205 17.539L8.205,20.32L19.893,20.32v-2.779A1.942,1.942 0,0 0,19.005 15.902Z" fill="#fff"/><path d="M16.459,7.681a3.409,3.409 0,1 1,-4.821 0,3.409 3.409,0 0,1 4.821,0" fill="#fff"/></g></svg>`;

// ---- Component chinh ----

const NavigationTabs = ({ selectedTab, handleTabChange }) => {
  // Dinh nghia 5 tab: moi tab co tabId, 2 phien ban icon (thuong va active) va nhan hien thi
  const navigationItems = [
    {
      tabId: "home",
      iconSvg: homeIconSvg,
      activeIconSvg: homeActiveIconSvg,
      displayText: "Home",
    },
    {
      tabId: "allapps",
      iconSvg: allAppIconSvg,
      activeIconSvg: allAppActiveIconSvg,
      displayText: "All Apps",
    },
    {
      tabId: "gold",
      iconSvg: goldIconSvg,
      activeIconSvg: goldActiveIconSvg,
      displayText: "Gold",
    },
    {
      tabId: "game",
      iconSvg: gameIconSvg,
      activeIconSvg: gameActiveIconSvg,
      displayText: "Game",
    },
    {
      tabId: "profile",
      iconSvg: profileIconSvg,
      activeIconSvg: profileActiveIconSvg,
      displayText: "Profile",
    },
  ];

  // Render mot tab item
  // - Neu tab dang duoc chon: dung icon active (nen tron xanh) va doi mau chu sang xanh
  // - Nguoc lai: dung icon thuong (xam) va chu xam #5F6368
  const renderTabItem = (item) => {
    const isSelected = selectedTab === item.tabId;
    // Chon icon dung dua tren trang thai active
    const iconSvgToRender = isSelected ? item.activeIconSvg : item.iconSvg;

    return (
      <TouchableOpacity
        key={item.tabId}
        style={tabStyles.item}
        onPress={() => handleTabChange(item.tabId)}
        activeOpacity={0.7}
      >
        {/* Icon SVG: kich thuoc 25x25 de dong deu tren thanh nav */}
        <SvgXml xml={iconSvgToRender} width={25} height={25} />
        {/* Nhan tab: doi mau xanh khi duoc chon */}
        <Text style={[tabStyles.text, isSelected && tabStyles.selectedText]}>
          {item.displayText}
        </Text>
      </TouchableOpacity>
    );
  };

  return (
    // Thanh nav nam ngang, phan bo deu 5 tab, co duong ke tren de tach biet voi noi dung
    <View style={tabStyles.wrapper}>
      {navigationItems.map(renderTabItem)}
    </View>
  );
};

const tabStyles = StyleSheet.create({
  wrapper: {
    flexDirection: "row",
    justifyContent: "space-around",
    alignItems: "flex-start",  // fix: "start" khong hop le trong RN, dung "flex-start"
    backgroundColor: "#fff",
    borderTopWidth: 1,
    borderColor: "#E8EAED",
    paddingBottom: 30,         // Khoang trong cho home indicator tren iPhone
  },
  item: {
    flex: 1,                   // Moi tab chiem deu 1/5 chieu rong
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 8,
  },
  text: {
    fontSize: 11,
    marginTop: 4,
    color: "#5F6368",          // Xam mac dinh
  },
  selectedText: {
    color: "#185ece",          // Xanh FPT khi duoc chon
  },
});

export default NavigationTabs;
