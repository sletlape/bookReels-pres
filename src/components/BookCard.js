import React from 'react';
import { View, Text, ImageBackground, StyleSheet, TouchableOpacity } from 'react-native';
import { COLORS, SIZES, FONTS } from '../constants/theme';

const BookCard = ({ title, author, coverUrl, variant = 'trending', onPress }) => {
  const isTrending = variant === 'trending';
  const isLibrary = variant === 'library';

  return (
    <TouchableOpacity
      style={[
        styles.container,
        isTrending ? styles.trendingContainer : styles.libraryContainer,
      ]}
      onPress={onPress}
    >
      <View
        style={[
          styles.imageContainer,
          isTrending ? styles.trendingImage : styles.libraryImage,
        ]}
      >
        <ImageBackground
          source={{ uri: coverUrl }}
          style={styles.image}
          imageStyle={{ borderRadius: SIZES.radiusLg }}
        />
      </View>
      <View style={styles.info}>
        <Text style={styles.title} numberOfLines={1}>
          {title}
        </Text>
        <Text style={styles.author} numberOfLines={1}>
          {author}
        </Text>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    gap: SIZES.base,
  },
  trendingContainer: {
    width: 256,
  },
  libraryContainer: {
    flex: 1,
    minWidth: 158,
  },
  imageContainer: {
    borderRadius: SIZES.radiusLg,
    overflow: 'hidden',
  },
  trendingImage: {
    aspectRatio: 16 / 10,
  },
  libraryImage: {
    aspectRatio: 3 / 4,
  },
  image: {
    width: '100%',
    height: '100%',
  },
  info: {
    paddingVertical: SIZES.base / 2,
  },
  title: {
    color: COLORS.white,
    fontSize: SIZES.medium,
    fontFamily: FONTS.display,
    fontWeight: 'bold',
  },
  author: {
    color: COLORS.text.secondaryDark,
    fontSize: SIZES.small,
    fontFamily: FONTS.display,
  },
});

export default BookCard;
