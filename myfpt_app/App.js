// ============================================================
// App.js — Root component của ứng dụng myFPT
//
// Vai trò:
//   - Quản lý state tab đang được chọn (currentTab)
//   - Render màn hình tương ứng với tab đó
//   - Hiển thị thanh điều hướng bottom (NavigationTabs) ở dưới cùng
//
// Cấu trúc layout:
//   rootContainer (flex: 1)
//   ├── <màn hình hiện tại>   (flex: 1, tự co giãn)
//   └── <NavigationTabs>      (chiều cao cố định)
// ============================================================

import React, { useState } from "react";
import { StyleSheet, View } from "react-native";
import ApplicationList from "./screens/ApplicationList";
import NavigationTabs from "./widgets/NavigationTabs";
import UserProfile from "./screens/UserProfile";

const App = () => {
  // currentTab lưu tabId đang active, khớp với tabId trong NavigationTabs
  // Mặc định mở tab "allapps" khi khởi động app
  const [currentTab, setCurrentTab] = useState("allapps");

  // Callback được truyền xuống NavigationTabs để cập nhật tab khi người dùng nhấn
  const handleTabSelection = (tabId) => {
    setCurrentTab(tabId);
  };

  // Trả về component màn hình tương ứng với tab đang chọn.
  // Các tab "home", "gold", "game" chưa có màn hình riêng nên fallback về ApplicationList.
  const renderCurrentScreen = () => {
    switch (currentTab) {
      case "allapps":
        return <ApplicationList />;
      case "profile":
        return <UserProfile />;
      // TODO: bổ sung màn hình cho các tab home, gold, game khi sẵn sàng
      default:
        return <ApplicationList />;
    }
  };

  return (
    // rootContainer chiếm toàn màn hình; màn hình con và nav bar tự chia nhau không gian
    <View style={appStyles.rootContainer}>
      {renderCurrentScreen()}
      {/* NavigationTabs nhận tab hiện tại và handler để highlight đúng tab */}
      <NavigationTabs selectedTab={currentTab} handleTabChange={handleTabSelection} />
    </View>
  );
};

const appStyles = StyleSheet.create({
  rootContainer: {
    flex: 1, // Chiếm toàn bộ chiều cao màn hình
  },
});

export default App;
