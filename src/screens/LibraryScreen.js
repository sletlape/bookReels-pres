import React from 'react';
import { View, Text, StyleSheet, SafeAreaView, ScrollView, TouchableOpacity, Image, FlatList } from 'react-native';
import { COLORS, SIZES, FONTS } from '../constants/theme';
import Icon from '../components/Icon';
import BookCard from '../components/BookCard';

const LibraryScreen = () => {
  const trendingBooks = [
    { id: '1', title: 'The Ruthless Elimination of Hurry', author: 'John Mark Comer', cover: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCqFe1A0EOAyukSPzZ3XBrxZzD_uW63lcRtv9jrevBmkVZWRaNrMYuKYgW9HjOn8twqeGqAKddBTQ0rmaeC-QnVmpbUZrmM2F1qfukAIlmsIMnIX8K2IJwfU3EFF4BbsiHz1-5QlTvRZPshwY9VaCYpsJ2RSM18F08Vw5n54-b9ZonNNw7piuEok5N-eC14pD_y7gX7nDIfUHMDng8IzWlaU-6Wevvfh5DKGHPewvAPAq1xbke7CWrk8oVc-kiWCyUc8GDoQcKYvtUF' },
    { id: '2', title: 'Atomic Habits', author: 'James Clear', cover: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCHsZRnl7PLnV2sa13s-Q0BatYkCH6qaGxJ6B2bQB4-YEdk0AqMMHLmIRmhw6uDQ4xAbJ8cfE06DrpoA17eZDSi_3YDlQxaCDUsxCtkbBldWM4ZNiO18YLKaL5lZRKnkGnN_9AtgfxYJyy6qdlnj7N7K9P_BiNp6J-rV2RJtmaALDM4pXrQNwlbITFOPDf39zgn5gChaa5yW-XtRd2oApZZHkskpjvEJqPObDZtf589lDcG3Qzb_HX325nu774ah1nPQvVWhdnDv6Fc' }
  ];

  const recentlyAdded = [
    { id: '3', title: 'The Great Divorce', author: 'C.S. Lewis', cover: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBsAR8AxCkfz-a_GDRMTEYWe4q4fXP7P4HQpHtzrEyuV6B6Bn0HmA-WMl_AXteLeJFjvVl2BKLgZmhIJEP_xCIzWnzVQGMsaOhtmq8gSacEkFdOJ2TUTz2KqibpHg6Q6OHBR0xcvB7SleRS2GENF4uyiA58fnHlYn3_gqxCzJlN7mjsLc6vMFaV_bUeOBn5VQFVPYZCZiyYEyYbklWpraJIhVi_PDxtsQIimneucDCNI2IU9EYOFYgcMB2BYufS9UECeVBQGRtjRsSQ' },
    { id: '4', title: 'The Cost of Discipleship', author: 'Dietrich Bonhoeffer', cover: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBcSa5BCxiTp0QwzCbQIeP3EZUWQxJE5Drr80SWTld-Q7QvH5UTKB4gCzFihf72tL9mhBnMoGgLB_1GMe24kdVlwdSNlhn-4GOgudhBeACsYUWY0DK_dR0zcVKuG75ORZS5WsI-NqCIaZ-P1_bKGIBMV33v2bxe3WbCvGjcWS5EahE-9mICeYItviah5wvmtVvQFEfBY0UqWCfUOYCSOwH5thzZpwLtzI0ohrbzC5GRtUXadJjWt3sBpaEVeVDI5lue0EglgP425m_B' }
  ];

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Library</Text>
        <View style={styles.headerActions}>
          <TouchableOpacity style={styles.searchBtn}>
            <Icon name="search" />
          </TouchableOpacity>
          <View style={styles.profilePic} />
        </View>
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Trending Now</Text>
          <FlatList 
            horizontal
            data={trendingBooks}
            keyExtractor={item => item.id}
            showsHorizontalScrollIndicator={false}
            renderItem={({ item }) => (
              <View style={{ marginRight: SIZES.medium }}>
                <BookCard 
                  title={item.title} 
                  author={item.author} 
                  coverUrl={item.cover} 
                  variant="trending" 
                />
              </View>
            )}
            contentContainerStyle={{ paddingHorizontal: SIZES.medium }}
          />
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Recently Added</Text>
          <View style={styles.grid}>
             {recentlyAdded.map(item => (
               <View key={item.id} style={styles.gridItem}>
                 <BookCard 
                   title={item.title} 
                   author={item.author} 
                   coverUrl={item.cover} 
                   variant="library" 
                 />
               </View>
             ))}
          </View>
        </View>

        <View style={[styles.section, { paddingBottom: 100 }]}>
           <Text style={styles.sectionTitle}>Popular in Your Network</Text>
           {/* Add more grid items here */}
        </View>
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
    fontSize: 24,
    fontWeight: 'bold',
  },
  headerActions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SIZES.medium,
  },
  searchBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: COLORS.slate[800],
    alignItems: 'center',
    justifyContent: 'center',
  },
  profilePic: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: COLORS.slate[700],
  },
  section: {
    marginTop: SIZES.extraLarge,
  },
  sectionTitle: {
    color: COLORS.white,
    fontSize: 22,
    fontWeight: 'bold',
    paddingHorizontal: SIZES.medium,
    marginBottom: SIZES.medium,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: SIZES.medium,
    gap: SIZES.medium,
  },
  gridItem: {
    width: '47%',
  }
});

export default LibraryScreen;
