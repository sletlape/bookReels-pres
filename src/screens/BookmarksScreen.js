import React from 'react';
import { View, Text, StyleSheet, SafeAreaView, ScrollView, TouchableOpacity, Image, TextInput } from 'react-native';
import { COLORS, SIZES, FONTS } from '../constants/theme';
import Icon from '../components/Icon';

const BookmarksScreen = ({ navigation }) => {
  const bookmarks = [
    {
      id: 1,
      title: "The Lord of the Rings",
      author: "J.R.R. Tolkien",
      text: "Chapter 1: A Long-expected Party. When Mr. Bilbo Baggins of Bag End announced that he would shortly be celebrating his eleventy-first birthday...",
      cover: "https://lh3.googleusercontent.com/aida-public/AB6AXuB3G0naGCXmzSx2-l-EuTpmQR8FjztaabZ3vlePiH3RKxAqCu2RaixQoGjk7P1yIDIKRl_6mZ9i479XFKxZ1qNbnVOzNzm9HcMyBZEEXIrBif6nU6wouFbKwNgOTH93YnQ5BW3T9I33p_m6LRDido_pU2jxHJ06akXqhENfwP2IZGxuBURfAADqlifzDpa52r2-zIECFibz3jnGgUMwQPExHjvtw_2oAAbYHoDqC4z2XQO3acLtXy11UAU_hwvAlUZ4kiWAc4_4wmQy"
    },
    {
      id: 2,
      title: "Pride and Prejudice",
      author: "Jane Austen",
      text: "Chapter 1. It is a truth universally acknowledged, that a single man in possession of a good fortune, must be in want of a wife.",
      cover: "https://lh3.googleusercontent.com/aida-public/AB6AXuBJ9JWmf0yaFUePD_WUDIP5s-fQAtGnsY3nAWBHrA3egrRKVJ2XE0neyCrOJuGnqfjgiO27WByb_ri5SYWv-fI7oDZST-z9N80tVRNt8SWwtRMFMAHEoHqiOHd9ybYrHm2z32a2VOtdkz55Mfr_NJ0BKoLVMeCJOPeuTyNkA8eg4Z77Gl_Gd2foYTWlZ0U2bKUOcbwFztFoIA7XxXMfOP9OteRENBecN1h3xVraZ6kDU8A4gAZMNxh0HmYAFLOvwe3sg62q4nexCFYn"
    }
  ];

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}><Icon name="arrow_back" /></TouchableOpacity>
        <Text style={styles.headerTitle}>My Bookmarks</Text>
        <TouchableOpacity><Icon name="sort" /></TouchableOpacity>
      </View>

      <View style={styles.searchContainer}>
        <View style={styles.searchBar}>
          <Icon name="search" color={COLORS.text.secondaryDark} />
          <TextInput 
            style={styles.searchInput} 
            placeholder="Search my bookmarks..." 
            placeholderTextColor={COLORS.text.secondaryDark}
          />
        </View>
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        {bookmarks.map(bookmark => (
          <View key={bookmark.id} style={styles.bookmarkCard}>
            <View style={styles.coverContainer}>
              <Image source={{ uri: bookmark.cover }} style={styles.cover} />
            </View>
            <View style={styles.info}>
              <Text style={styles.title}>{bookmark.title}</Text>
              <Text style={styles.author}>{bookmark.author}</Text>
              <Text style={styles.text} numberOfLines={3}>{bookmark.text}</Text>
            </View>
            <TouchableOpacity style={styles.moreBtn}>
              <Icon name="more_vert" color={COLORS.text.secondaryDark} />
            </TouchableOpacity>
          </View>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background.dark,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: SIZES.medium,
  },
  headerTitle: {
    color: COLORS.white,
    fontSize: SIZES.large,
    fontWeight: 'bold',
  },
  searchContainer: {
    padding: SIZES.medium,
  },
  searchBar: {
    flexDirection: 'row',
    backgroundColor: COLORS.background.card,
    borderRadius: SIZES.radius,
    paddingHorizontal: SIZES.medium,
    height: 56,
    alignItems: 'center',
    gap: SIZES.base,
  },
  searchInput: {
    flex: 1,
    color: COLORS.white,
    fontSize: 16,
  },
  content: {
    padding: SIZES.medium,
    gap: SIZES.medium,
  },
  bookmarkCard: {
    flexDirection: 'row',
    backgroundColor: COLORS.background.card,
    padding: SIZES.medium,
    borderRadius: SIZES.radiusLg,
    gap: SIZES.medium,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  coverContainer: {
    width: 72,
    height: 112,
    borderRadius: 6,
    overflow: 'hidden',
  },
  cover: {
    width: '100%',
    height: '100%',
  },
  info: {
    flex: 1,
    justifyContent: 'center',
  },
  title: {
    color: COLORS.white,
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 2,
  },
  author: {
    color: COLORS.text.secondaryDark,
    fontSize: 14,
    fontWeight: '500',
    marginBottom: 4,
  },
  text: {
    color: COLORS.text.secondaryDark,
    fontSize: 12,
    lineHeight: 18,
  },
  moreBtn: {
    padding: 4,
  }
});

export default BookmarksScreen;
