import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { COLORS } from '../constants/theme';

const Icon = ({ name, color = COLORS.white, size = 24 }) => {
  // Map some names if needed, but MaterialIcons covers most of the design's needs
  let iconName = name;
  if (name === 'auto_stories') iconName = 'menu-book';
  if (name === 'ios_share') iconName = 'share';
  if (name === 'chat_bubble') iconName = 'chat-bubble';
  if (name === 'workspace_premium') iconName = 'stars';
  if (name === 'expand_more') iconName = 'expand-more';
  if (name === 'open_in_new') iconName = 'open-in-new';
  if (name === 'keyboard_double_arrow_up') iconName = 'keyboard-double-arrow-up';
  if (name === 'description') iconName = 'description';
  if (name === 'local_library') iconName = 'local-library';
  if (name === 'person') iconName = 'person';
  if (name === 'search') iconName = 'search';
  if (name === 'bookmark') iconName = 'bookmark';
  if (name === 'more_vert') iconName = 'more-vert';
  if (name === 'arrow_back') iconName = 'arrow-back';
  if (name === 'close') iconName = 'close';
  if (name === 'stars') iconName = 'stars';
  if (name === 'target') iconName = 'gps-fixed';
  if (name === 'timer') iconName = 'timer';
  if (name === 'local_fire_department') iconName = 'whatshot';
  if (name === 'notifications') iconName = 'notifications';
  if (name === 'send') iconName = 'send';
  if (name === 'add') iconName = 'add';
  if (name === 'edit') iconName = 'edit';
  if (name === 'settings') iconName = 'settings';
  if (name === 'book_2') iconName = 'book';
  if (name === 'explore') iconName = 'explore';
  if (name === 'library_books') iconName = 'library-books';

  return (
    <MaterialIcons name={iconName} size={size} color={color} />
  );
};

export default Icon;
