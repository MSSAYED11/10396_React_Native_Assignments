import { useRouter } from 'expo-router';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { categories, type Category } from '@/data/categories';
import { products } from '@/data/products';

type StoreInfo = {
  id: string;
  icon: string;
  title: string;
  detail: string;
};

const storeInfo: StoreInfo[] = [
  { id: 'hours', icon: '🕗', title: 'Open daily', detail: '8 AM – 11 PM, including exam weeks' },
  { id: 'pickup', icon: '📍', title: 'Pickup point', detail: 'Student Centre, ground floor counter' },
  { id: 'browse', icon: '👀', title: 'Browse first', detail: 'Check what is on the shelf before you walk over' },
];

export default function ExploreScreen() {
  const router = useRouter();

  const openCategory = (category: Category) => {
    router.push({
      pathname: '/category/[id]',
      params: { id: category.id },
    });
  };

  return (
    <SafeAreaView style={styles.container} edges={['top', 'left', 'right']}>
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <Text style={styles.title}>Explore the store</Text>
        <Text style={styles.subtitle}>
          A quick guide to the CampusStore counter and every aisle on the shelf.
        </Text>

        <View style={styles.infoList}>
          {storeInfo.map((info) => (
            <View key={info.id} style={styles.infoCard}>
              <Text style={styles.infoIcon}>{info.icon}</Text>
              <View style={styles.infoText}>
                <Text style={styles.infoTitle}>{info.title}</Text>
                <Text style={styles.infoDetail}>{info.detail}</Text>
              </View>
            </View>
          ))}
        </View>

        <Text style={styles.sectionTitle}>Aisles</Text>
        {categories.map((category) => {
          const count = products.filter((product) => product.categoryId === category.id).length;
          return (
            <Pressable
              key={category.id}
              style={({ pressed }) => [styles.aisleRow, pressed && styles.aisleRowPressed]}
              onPress={() => openCategory(category)}
              accessibilityRole="button"
              accessibilityLabel={`Open ${category.name}, ${count} products`}
            >
              <Text style={styles.aisleName}>{category.name}</Text>
              <Text style={count > 0 ? styles.aisleCount : styles.aisleEmpty}>
                {count > 0 ? `${count} items ›` : 'Restocking ›'}
              </Text>
            </Pressable>
          );
        })}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  content: {
    padding: 20,
    paddingBottom: 32,
  },
  title: {
    fontSize: 26,
    fontWeight: '800',
    color: '#1E1B4B',
  },
  subtitle: {
    fontSize: 14,
    lineHeight: 20,
    color: '#475569',
    marginTop: 6,
  },
  infoList: {
    marginTop: 18,
    gap: 10,
  },
  infoCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#EEF2FF',
    borderRadius: 14,
    padding: 14,
  },
  infoIcon: {
    fontSize: 22,
    marginRight: 12,
  },
  infoText: {
    flex: 1,
  },
  infoTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: '#1E1B4B',
  },
  infoDetail: {
    fontSize: 13,
    color: '#475569',
    marginTop: 2,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '800',
    color: '#1E1B4B',
    marginTop: 26,
    marginBottom: 8,
  },
  aisleRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: '#E2E8F0',
  },
  aisleRowPressed: {
    backgroundColor: '#F8FAFC',
  },
  aisleName: {
    fontSize: 15,
    fontWeight: '600',
    color: '#0F172A',
  },
  aisleCount: {
    fontSize: 13,
    fontWeight: '700',
    color: '#4338CA',
  },
  aisleEmpty: {
    fontSize: 13,
    fontWeight: '700',
    color: '#C2410C',
  },
});
