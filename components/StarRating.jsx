import React from 'react';
import { StyleSheet, View } from 'react-native';
import { FontAwesome } from '@expo/vector-icons';

const StarRating = ({ score, size = 16 }) => {
  // 【關鍵修正】強制將傳入的 score 轉為數字，若無則設為 0
  const numericScore = Number(score) || 0; 
  
  const stars = [];
  const maxStars = 5;

  for (let i = 1; i <= maxStars; i++) {
    // 使用轉型後的 numericScore 進行比較，絕對安全
    if (i <= numericScore) {
      // 實心星星
      stars.push(<FontAwesome key={i} name="star" size={size} color="#FFD700" />);
    } else if (i - 0.5 <= numericScore) {
      // 半星星
      stars.push(<FontAwesome key={i} name="star-half-full" size={size} color="#FFD700" />);
    } else {
      // 空心星星
      stars.push(<FontAwesome key={i} name="star-o" size={size} color="#D3D3D3" />);
    }
  }

  return (
    <View style={styles.starContainer}>
      {stars}
    </View>
  );
};

const styles = StyleSheet.create({
  starContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    // 注意：這裡的 marginTop 16 可能會讓你在詳情頁的文字跑掉
    // 建議根據需求調整或從外部 props 傳入樣式
    marginTop: 8, 
  },
});

export default StarRating;