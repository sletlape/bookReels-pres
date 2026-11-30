import React from 'react';
import { View, Text, StyleSheet, SafeAreaView, ScrollView, TouchableOpacity, Image, TextInput } from 'react-native';
import { COLORS, SIZES, FONTS } from '../constants/theme';
import Icon from '../components/Icon';

const CommentsScreen = ({ navigation }) => {
  const comments = [
    {
      id: 1,
      user: "Alex Rivers",
      time: "2h ago",
      text: "The technical detail in this chapter is insane! I love how Mark calculates his water supply. It makes it feel so real. 🚀",
      likes: 24,
      replies: [
        {
          id: 2,
          user: "Sam Smith",
          time: "1h ago",
          text: "Exactly! It makes the stakes feel so much higher when you see the actual math behind his survival.",
          likes: 8
        }
      ]
    },
    {
      id: 3,
      user: "Jordan Lee",
      time: "45m ago",
      text: "Do you think he'll actually make it to the Ares 4 site? It's such a long journey for that rover.",
      likes: 12
    }
  ];

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <TouchableOpacity onPress={() => navigation.goBack()}><Icon name="arrow_back" /></TouchableOpacity>
          <Text style={styles.headerTitle}>Discussion</Text>
        </View>
        <TouchableOpacity><Icon name="share" /></TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.bookContext}>
          <View style={styles.contextInfo}>
             <Text style={styles.sectionLabel}>Current Section</Text>
             <Text style={styles.bookTitle}>The Martian</Text>
             <Text style={styles.chapterTitle}>Chapter 7: The Hab Logic</Text>
             <TouchableOpacity style={styles.excerptBtn}>
               <Text style={styles.excerptText}>Read Excerpt</Text>
               <Icon name="open_in_new" size={14} />
             </TouchableOpacity>
          </View>
          <View style={styles.bookCover}>
             <Image 
                source={{ uri: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCn32i0ZpsmvEcxSVy-qW5wF30RTC68Na5tWlh8D-2TtFbRH6OxYI1Vw6Qrw19JAUTbHQkRIq51OF7BRaA_gark6LgWLYGFiJccbLlIobmDKec9ByZkNiSi4rmM_9Cj2gaTC7qhccbJRIxPptUSUm0j5F14nQXLl56Fab17B5fpDCONLsqKCS-aHpYSEf_uGPDrcpCyfT9hNJWZj-f-pfP6W6CGXupoQ6hJRNkLAvfF_3stpF-sH7UZGS_932aQhpex2LFEhOkJcuxi' }}
                style={styles.image}
             />
          </View>
        </View>

        <View style={styles.divider}>
          <Text style={styles.countText}>128 Thoughts</Text>
          <TouchableOpacity style={styles.sortBtn}>
            <Text style={styles.sortText}>SORT BY RECENT</Text>
            <Icon name="expand_more" size={16} color={COLORS.primary} />
          </TouchableOpacity>
        </View>

        <View style={styles.commentList}>
          {comments.map(comment => (
            <View key={comment.id} style={styles.commentItem}>
              <View style={styles.mainComment}>
                <View style={styles.avatar} />
                <View style={styles.commentBody}>
                  <View style={styles.commentHeader}>
                    <Text style={styles.userName}>{comment.user}</Text>
                    <Text style={styles.timeText}>{comment.time}</Text>
                  </View>
                  <Text style={styles.commentText}>{comment.text}</Text>
                  <View style={styles.commentActions}>
                    <TouchableOpacity style={styles.actionBtn}>
                      <Icon name="favorite" size={18} color={COLORS.primary} />
                      <Text style={styles.actionText}>{comment.likes}</Text>
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.actionBtn}>
                      <Icon name="chat_bubble" size={18} color={COLORS.text.secondaryDark} />
                      <Text style={[styles.actionText, { color: COLORS.text.secondaryDark }]}>Reply</Text>
                    </TouchableOpacity>
                  </View>
                </View>
              </View>

              {comment.replies && comment.replies.map(reply => (
                <View key={reply.id} style={styles.nestedReply}>
                   <View style={styles.nestedAvatar} />
                   <View style={styles.commentBody}>
                      <View style={styles.commentHeader}>
                        <Text style={styles.userNameSmall}>{reply.user}</Text>
                        <Text style={styles.timeTextSmall}>{reply.time}</Text>
                      </View>
                      <Text style={styles.commentTextSmall}>{reply.text}</Text>
                   </View>
                </View>
              ))}
            </View>
          ))}
        </View>
      </ScrollView>

      <View style={styles.inputBar}>
         <View style={styles.userAvatar} />
         <View style={styles.inputContainer}>
           <TextInput 
              style={styles.input} 
              placeholder="Share your thoughts..." 
              placeholderTextColor={COLORS.text.secondaryDark}
           />
           <TouchableOpacity style={styles.sendBtn}>
             <Icon name="send" color={COLORS.primary} />
           </TouchableOpacity>
         </View>
      </View>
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
    borderBottomWidth: 1,
    borderBottomColor: COLORS.slate[800],
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SIZES.medium,
  },
  headerTitle: {
    color: COLORS.white,
    fontSize: SIZES.large,
    fontWeight: 'bold',
  },
  content: {
    paddingBottom: 100,
  },
  bookContext: {
    margin: SIZES.medium,
    padding: SIZES.medium,
    backgroundColor: COLORS.background.card,
    borderRadius: SIZES.radiusLg,
    flexDirection: 'row',
    gap: SIZES.medium,
  },
  contextInfo: {
    flex: 1,
  },
  sectionLabel: {
    color: COLORS.primary,
    fontSize: 10,
    fontWeight: 'bold',
    textTransform: 'uppercase',
    marginBottom: 4,
  },
  bookTitle: {
    color: COLORS.white,
    fontSize: 18,
    fontWeight: 'bold',
  },
  chapterTitle: {
    color: COLORS.text.secondaryDark,
    fontSize: 14,
  },
  excerptBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.primary,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
    marginTop: 12,
    alignSelf: 'flex-start',
    gap: 4,
  },
  excerptText: {
    color: COLORS.white,
    fontSize: 12,
    fontWeight: 'bold',
  },
  bookCover: {
    width: 80,
    height: 110,
    borderRadius: 8,
    overflow: 'hidden',
  },
  image: {
    width: '100%',
    height: '100%',
  },
  divider: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: SIZES.medium,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.slate[800],
  },
  countText: {
    color: COLORS.text.secondaryDark,
    fontSize: 12,
    fontWeight: 'bold',
    textTransform: 'uppercase',
  },
  sortBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  sortText: {
    color: COLORS.primary,
    fontSize: 12,
    fontWeight: 'bold',
  },
  commentList: {
    padding: SIZES.medium,
  },
  commentItem: {
    marginBottom: SIZES.extraLarge,
  },
  mainComment: {
    flexDirection: 'row',
    gap: SIZES.medium,
  },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: COLORS.slate[800],
  },
  commentBody: {
    flex: 1,
  },
  commentHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 4,
  },
  userName: {
    color: COLORS.white,
    fontWeight: 'bold',
    fontSize: 14,
  },
  timeText: {
    color: COLORS.text.secondaryDark,
    fontSize: 12,
  },
  commentText: {
    color: COLORS.text.dark,
    fontSize: 14,
    lineHeight: 20,
  },
  commentActions: {
    flexDirection: 'row',
    gap: 24,
    marginTop: 12,
  },
  actionBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  actionText: {
    color: COLORS.primary,
    fontSize: 12,
    fontWeight: 'bold',
  },
  nestedReply: {
    flexDirection: 'row',
    marginLeft: 40,
    marginTop: SIZES.medium,
    paddingLeft: SIZES.medium,
    borderLeftWidth: 2,
    borderLeftColor: COLORS.slate[800],
    gap: 12,
  },
  nestedAvatar: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: COLORS.slate[800],
  },
  userNameSmall: {
    color: COLORS.white,
    fontWeight: 'bold',
    fontSize: 12,
  },
  timeTextSmall: {
    color: COLORS.text.secondaryDark,
    fontSize: 10,
  },
  commentTextSmall: {
    color: COLORS.text.dark,
    fontSize: 12,
  },
  inputBar: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    flexDirection: 'row',
    padding: SIZES.medium,
    backgroundColor: COLORS.background.dark,
    borderTopWidth: 1,
    borderTopColor: COLORS.slate[800],
    alignItems: 'center',
    gap: SIZES.medium,
  },
  userAvatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: COLORS.slate[800],
  },
  inputContainer: {
    flex: 1,
    flexDirection: 'row',
    backgroundColor: COLORS.slate[800],
    borderRadius: 20,
    paddingHorizontal: 16,
    alignItems: 'center',
  },
  input: {
    flex: 1,
    height: 40,
    color: COLORS.white,
    fontSize: 14,
  },
  sendBtn: {
    marginLeft: 8,
  }
});

export default CommentsScreen;
