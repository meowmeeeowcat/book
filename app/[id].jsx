import React, { useState } from 'react';
import { useLocalSearchParams, useRouter } from 'expo-router';
// 建議安裝後改為: import { SafeAreaView } from 'react-native-safe-area-context';
import { Pressable, Text, View, StyleSheet, ScrollView, Image, SafeAreaView } from 'react-native';
import { FontAwesome } from '@expo/vector-icons';
import StarRating from '../components/StarRating';

// 建立圖片對照表，解決 require 不能動態拼接的問題
const bookImages = {
  '1': require('../images/img_book_fashinopolis.png'),
  '2': require('../images/img_book_chanel.png'),
  '3': require('../images/img_book_calligraphy.png'),
  '4': require('../images/img_book_ysl.png'),
  '5': require('../images/img_book_tbos.png'),
  '6': require('../images/img_book_stitchedup.png'),
};

export default function BookDetail() {
  const { title, author, rating, id } = useLocalSearchParams();
  const [isBookmarked, setIsBookmarked] = useState(false);
  const router = useRouter();

  // 根據 ID 選擇圖片，若無則顯示 YSL 當作預設
  const selectedImage = bookImages[id] || require('../images/img_book_ysl.png');
  // 強制轉型為數字，並給予預設值 0
  const score = Number(rating) || 0;

  return (
    <SafeAreaView style={styles.container}>
      {/* 1. Header 部分 (避開 iPhone 瀏海) */}
      <View style={styles.header}>
        <Pressable 
          onPress={() => router.back()}
          style={({ pressed }) => [{ opacity: pressed ? 0.5 : 1 }, styles.iconBtn]}
        >
          <FontAwesome name="chevron-left" size={20} color="#131313" />
        </Pressable>
        
        {/* 2. 這裡原本的標題不見了，改為純物件 */}
        {/* 修改這裡的 Pressable */}
        <Pressable 
          onPress={() => setIsBookmarked(!isBookmarked)} // 點擊時反轉狀態
          style={({ pressed }) => [{ opacity: pressed ? 0.5 : 1 }, styles.iconBtn]}
        >
          <FontAwesome 
            name={isBookmarked ? "bookmark" : "bookmark-o"} // true 顯示實心，false 顯示空心
            size={20} 
            color={isBookmarked ? "#6200EE" : "#131313"} // true 變紫色，false 為黑色
          />
        </Pressable>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        {/* 3. 書籍大圖與精緻陰影 (iOS & Android) */}
        <View style={styles.imageShadow}>
           <Image source={selectedImage} style={styles.bigCover} resizeMode="contain" />
        </View>

        {/* 4. 文字內容與對齊 */}
        <Text style={styles.detailTitle}>{title}</Text>
        <Text style={styles.detailAuthor}>{author}</Text>

        {/* 5. 評分區塊 (星星 + 數字) */}
        <View style={styles.ratingRow}>
          <StarRating score={score} size={20} />
          {/* 修改這裡：避免顯示 NaN，並顯示小數點後一位 */}
          <Text style={styles.scoreText}>{score.toFixed(1)} / 5.0</Text>
        </View>

        {/* 6. 描述文字與行高 */}
        <Text style={styles.description}>
          A spectacular visual journey through 40 years of haute couture from one of the best-known and most trend-setting brands in fashion.
        </Text>

        {/* 7. 購買按鈕 (背景與按下樣式) */}
        <Pressable 
          style={({ pressed }) => [
            styles.buyButton,
            { backgroundColor: pressed ? '#4b00b5' : '#6200EE' }
          ]}
        >
          <Text style={styles.buyButtonText}>BUY NOW FOR $46.99</Text>
        </Pressable>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    paddingTop:32,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 24,
    height: 60,
  },
  iconBtn: {
    padding: 8,
  },
  scrollContent: {
    alignItems: 'center',
    paddingHorizontal: 24,
    paddingBottom: 40,
  },
  imageShadow: {
    marginTop: 20,
    marginBottom: 30,
    // iOS 陰影
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 12 },
    shadowOpacity: 0.15,
    shadowRadius: 10,
    // Android 陰影
    elevation: 15,
  },
  bigCover: {
    width: 220,
    height: 320,
    borderRadius: 12,
  },
  detailTitle: {
    fontSize: 26,
    fontWeight: 'bold',
    textAlign: 'center',
    color: '#131313',
    marginTop: 10,
  },
  detailAuthor: {
    fontSize: 16,
    color: 'gray',
    marginTop: 8,
  },
  ratingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 15,
    gap: 10,
  },
  scoreText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#131313',
  },
  description: {
    fontSize: 14,
    color: '#131313',
    lineHeight: 24, // 增加行高，提升可讀性
    textAlign: 'center',
    marginVertical: 20,
  },
  buyButton: {
    width: '60%',
    height: 50,
    borderRadius: 4,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 10,
  },
  buyButtonText: {
    color: '#fff',
    fontSize: 16,
  },
});