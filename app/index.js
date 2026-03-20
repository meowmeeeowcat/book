import React from 'react';
import { Pressable, StyleSheet, Text, View, Image, FlatList, TouchableOpacity } from "react-native";
import { useRouter } from 'expo-router'; 
import { FontAwesome } from '@expo/vector-icons'; 
import Header from '../components/Header.jsx';
import StarRating from '../components/StarRating';

const books1 = [
  { id: '1', title: 'Fashionopolis', author: 'Dana Thomas', cover: require('../images/img_book_fashinopolis.png'), rating: 4 },
  { id: '2', title: 'Chanel', author: 'Patrick Mauriès', cover: require('../images/img_book_chanel.png'), rating: 5 },
  { id: '3', title: 'Calligraphy', author: 'June & Lucy', cover: require('../images/img_book_calligraphy.png'), rating: 4 }
];

const books2 = [
  { id: '4', title: 'Yves Saint Laurent', author: 'Suzy Menkes', rating: 4, cover: require('../images/img_book_ysl.png' ) },
  { id: '5', title: 'The Book of Signs', author: 'Rudolf Koch', rating: 3, cover: require('../images/img_book_tbos.png' ) },
  { id: '6', title: 'Stitched Up', author: 'Tansy E. Hoskins', rating: 3, cover: require('../images/img_book_stitchedup.png' ) }
];

export default function MainApp() {
  const router = useRouter();

  // 修正：將 item 渲染邏輯寫在組件內，確保可以使用 router
  const BookItem = ({ item, showStars }) => (
    <Pressable 
      onPress={() => router.push({
        pathname: `/${item.id}`,
        params: { title: item.title, author: item.author, rating: item.rating }
      })}
      // 簡化樣式邏輯，避免 Boolean 判定錯誤
      style={({ pressed }) => [
        styles.bookCard,
        { opacity: pressed ? 0.6 : 1 }
      ]}
    >
      <Image source={item.cover} style={styles.coverImage} resizeMode="contain" />
      
      {showStars && <StarRating score={item.rating} size={14} />}

      <Text style={styles.booktitle} numberOfLines={1}>{item.title}</Text>
      <Text style={styles.author} numberOfLines={1}>{item.author}</Text>
    </Pressable>
  );

  return (
    <View style={styles.container}>
      <View style={styles.content}>
        <Header />
        
        <Text style={styles.sectionTitle}>Popular Books</Text>
        <FlatList
          style={styles.listContainer}
          data={books1}
          renderItem={({ item }) => <BookItem item={item} showStars={false} />}
          keyExtractor={(item) => item.id}
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.listContent}
        />

        <Text style={styles.sectionTitle}>Newest</Text>
        <FlatList
          style={styles.listContainer}
          data={books2}
          renderItem={({ item }) => <BookItem item={item} showStars={true} />}
          keyExtractor={(item) => item.id}
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.listContent}
        />
      </View>

      <View style={styles.bottomNav}>
        <TouchableOpacity style={styles.navItem}>
          <FontAwesome name="home" size={24} color="#8A2BE2" />
          <Text style={[styles.navText, { color: '#8A2BE2', fontWeight: 'bold' }]}>Home</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.navItem}>
          <FontAwesome name="bookmark" size={24} color="#888" />
          <Text style={styles.navText}>Wishlist</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.navItem}>
          <FontAwesome name="book" size={24} color="#888" />
          <Text style={styles.navText}>My books</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  content: {
    flex: 1,
    paddingTop: 10,
  },
  sectionTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#131313',
    paddingHorizontal: 24,
    marginTop: 20,
    marginBottom: 10,
  },
  listContainer: {
    flexGrow: 0,
  },
  listContent: {
    paddingLeft: 24,
    paddingRight: 8,
  },
  bookCard: {
    width: 140,
    marginRight: 16,
  },
  coverImage: {
    width: 140,
    height: 200,
    borderRadius: 8,
    backgroundColor: '#f0f0f0',
    marginBottom: 6,
  },
  booktitle: {
    fontSize: 16,
    fontWeight: 'bold',
    marginTop: 4,
  },
  author: {
    color: 'gray',
    fontSize: 14,
    marginTop: 2,
  },
  bottomNav: {
    flexDirection: 'row',
    height: 80,
    borderTopWidth: 1,
    borderTopColor: '#eee',
    backgroundColor: '#fff',
    paddingBottom: 20,
  },
  navItem: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  navText: {
    fontSize: 12,
    marginTop: 4,
    color: '#888',
  },
});