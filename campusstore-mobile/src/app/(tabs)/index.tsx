import { useRouter } from 'expo-router';
import { useState } from 'react';
import {
  Keyboard,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import CategoryCard from '@/components/CategoryCard';
import { categories, type Category } from '@/data/categories';

export default function HomeScreen() {
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState('');

  const clearSearch = () => {
    setSearchQuery('');
  };

  const handleCategoryPress = (category: Category) => {
    router.push({
      pathname: '/category/[id]',
      params: { id: category.id },
    });
  };

  return (
    <SafeAreaView style={styles.container} edges={['top', 'left', 'right']}>
      {/* HEADER: app identity + campus location */}
      <View style={styles.header}>
        <View style={styles.topRow}>
          <View style={styles.brandContainer}>
            <Text style={styles.brand}>CAMPUSSTORE</Text>
            <Text style={styles.tagline}>Ready for your next class</Text>
          </View>
          <View style={styles.badge}>
            <Text style={styles.badgeEmoji}>🎒</Text>
          </View>
        </View>

        <View style={styles.locationRow}>
          <Text style={styles.locationIcon}>📍</Text>
          <View style={styles.locationDetails}>
            <Text style={styles.locationTitle}>Hostel Block C ▼</Text>
            <Text style={styles.address}>North Campus · Student Centre pickup</Text>
          </View>
        </View>

        <View style={styles.infoRow}>
          <View style={styles.infoChip}>
            <Text style={styles.infoChipText}>🕗 Open 8 AM – 11 PM</Text>
          </View>
          <View style={styles.infoChip}>
            <Text style={styles.infoChipText}>🎓 Student prices</Text>
          </View>
        </View>
      </View>

      {/* SEARCH AREA (controlled by searchQuery state) */}
      <View style={styles.searchSection}>
        <View style={styles.searchContainer}>
          <Text style={styles.searchIcon}>🔍</Text>
          <TextInput
            style={styles.searchInput}
            placeholder="Search notebooks, snacks, bottles..."
            placeholderTextColor="#94A3B8"
            value={searchQuery}
            onChangeText={setSearchQuery}
            autoCorrect={false}
            autoCapitalize="none"
            returnKeyType="search"
            accessibilityLabel="Search campus essentials"
            onSubmitEditing={() => Keyboard.dismiss()}
          />
          {searchQuery.length > 0 && (
            <Pressable
              onPress={clearSearch}
              style={styles.clearButton}
              accessibilityRole="button"
              accessibilityLabel="Clear search"
            >
              <Text style={styles.clearText}>✕</Text>
            </Pressable>
          )}
        </View>
        {searchQuery.trim().length > 0 && (
          <Text style={styles.searchPreview}>Searching for: {searchQuery.trim()}</Text>
        )}
      </View>

      {/* SCROLLABLE CATEGORY SECTION */}
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        <View style={styles.categorySection}>
          <Text style={styles.sectionTitle}>Shop by Category</Text>
          <Text style={styles.sectionIntro}>
            Everything a student needs between lectures, labs and late-night study
            sessions — stationery, snacks, study gear, bottles and room essentials,
            all available at the campus store.
          </Text>

          <View style={styles.categoryGrid}>
            {categories.map((category) => (
              <View key={category.id} style={styles.categoryWrapper}>
                <CategoryCard category={category} onPress={handleCategoryPress} />
              </View>
            ))}
          </View>

          <View style={styles.noteCard}>
            <Text style={styles.noteTitle}>📚 Exam week is coming</Text>
            <Text style={styles.noteText}>
              Stock up on highlighters, sticky notes and refills before the queue gets
              long. Tap a category above to start browsing.
            </Text>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  header: {
    backgroundColor: '#EEF2FF',
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 20,
    borderBottomLeftRadius: 24,
    borderBottomRightRadius: 24,
  },
  topRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  brandContainer: {
    flex: 1,
  },
  brand: {
    fontSize: 14,
    fontWeight: '800',
    letterSpacing: 1.5,
    color: '#4338CA',
  },
  tagline: {
    fontSize: 23,
    fontWeight: 'bold',
    color: '#1E1B4B',
    marginTop: 4,
  },
  badge: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#FFFFFF',
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: 12,
  },
  badgeEmoji: {
    fontSize: 24,
  },
  locationRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 16,
  },
  locationIcon: {
    fontSize: 20,
    marginRight: 8,
  },
  locationDetails: {
    flex: 1,
  },
  locationTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#1E1B4B',
  },
  address: {
    fontSize: 13,
    color: '#475569',
    marginTop: 2,
  },
  infoRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginTop: 14,
  },
  infoChip: {
    backgroundColor: '#FFFFFF',
    borderRadius: 999,
    paddingHorizontal: 12,
    paddingVertical: 6,
  },
  infoChipText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#3730A3',
  },
  searchSection: {
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 8,
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F8FAFC',
    borderWidth: 1,
    borderColor: '#CBD5E1',
    borderRadius: 14,
    paddingHorizontal: 14,
    height: 52,
  },
  searchIcon: {
    fontSize: 18,
    marginRight: 10,
  },
  searchInput: {
    flex: 1,
    fontSize: 15,
    color: '#0F172A',
    paddingVertical: 0,
  },
  clearButton: {
    padding: 8,
    marginLeft: 4,
  },
  clearText: {
    fontSize: 16,
    color: '#64748B',
  },
  searchPreview: {
    fontSize: 14,
    color: '#4338CA',
    fontWeight: '600',
    marginTop: 10,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: 32,
  },
  categorySection: {
    paddingHorizontal: 20,
    paddingTop: 16,
  },
  sectionTitle: {
    fontSize: 21,
    fontWeight: 'bold',
    color: '#1E1B4B',
  },
  sectionIntro: {
    fontSize: 14,
    lineHeight: 21,
    color: '#475569',
    marginTop: 6,
  },
  categoryGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    rowGap: 18,
    marginTop: 18,
    marginHorizontal: -6,
  },
  categoryWrapper: {
    width: '33.3333%',
    paddingHorizontal: 6,
  },
  noteCard: {
    marginTop: 24,
    padding: 16,
    borderRadius: 16,
    backgroundColor: '#FFF7ED',
    borderWidth: 1,
    borderColor: '#FED7AA',
  },
  noteTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: '#9A3412',
  },
  noteText: {
    fontSize: 13,
    lineHeight: 19,
    color: '#7C2D12',
    marginTop: 4,
  },
});
