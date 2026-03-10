import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { COLORS, SIZES, FONTS } from '../constants/theme';

const Header = ({ title, leftIcon, rightIcon, onLeftPress, onRightPress, transparent }) => {
  return (
    <View style={[styles.container, transparent && styles.transparent]}>
      <TouchableOpacity onPress={onLeftPress} style={styles.iconButton}>
        {leftIcon}
      </TouchableOpacity>
      <Text style={styles.title}>{title}</Text>
      <TouchableOpacity onPress={onRightPress} style={styles.iconButton}>
        {rightIcon}
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'between',
    paddingHorizontal: SIZES.base * 2,
    paddingVertical: SIZES.base * 2,
    backgroundColor: COLORS.background.dark,
  },
  transparent: {
    backgroundColor: 'transparent',
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    zIndex: 10,
  },
  title: {
    flex: 1,
    textAlign: 'center',
    color: COLORS.white,
    fontSize: SIZES.large,
    fontFamily: FONTS.display,
    fontWeight: 'bold',
  },
  iconButton: {
    padding: SIZES.base,
    borderRadius: SIZES.radiusFull,
  },
});

export default Header;
