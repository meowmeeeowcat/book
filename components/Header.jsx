import { StyleSheet, View, Image, TouchableOpacity } from 'react-native';

export default function Header() {
  return (
    // 使用最外層 View 來包裹 marginTop
    <View style={styles.headerContainer}>
      <View style={styles.topRow}>
        {/* 通常圖示會包在 TouchableOpacity 裡面，讓它可以點擊 */}
        <TouchableOpacity style={styles.iconBtn}>
          <Image source={require('../images/icon_menu.png')} style={styles.icon} />
        </TouchableOpacity>
        
        <TouchableOpacity style={styles.iconBtn}>
          <Image source={require('../images/icon_search.png')} style={styles.icon} />
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  // 1. 處理上方間距
  headerContainer: {
    // 如果你有用 SafeAreaView，這裡可以設小一點
    marginTop: 20, 
    // 關鍵：確保寬度撐滿螢幕，這樣 'space-between' 才有意義
    width: '100%', 
  },
  // 2. 處理水平對齊
  topRow: {
    flexDirection: 'row', // 橫向排列
    justifyContent: 'space-between', // 兩端對齊（關鍵）
    alignItems: 'center', // 垂直置中（關鍵）
    height: 56, // 標準 Header 高度
    // 3. 設定水平間距，取代寫死的寬度
    paddingHorizontal: 8, 
    backgroundColor: '#ffffff', // 確保背景是白的
  },
  // 4. 優化圖示點擊區域
  iconBtn: {
    padding: 10, // 增加可點擊範圍，這對使用者體驗很重要
  },
  icon: {
    // 建議給圖示一個固定大小，防止圖片資源大小不一
    width: 24,
    height: 24,
    resizeMode: 'contain', // 確保圖片不變形
  },
});