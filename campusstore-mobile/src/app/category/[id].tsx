import { Stack, useLocalSearchParams, useRouter } from 'expo-router';
import { Alert, FlatList, Image, Pressable, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import ProductCard from '@/components/ProductCard';
import { categories } from '@/data/categories';
import { products, type Product } from '@/data/products';

export default function CategoryScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id: string }>();

  // find returns the first matching Category, or undefined for an unknown id.
  const category = categories.find((item) => item.id === id);

  // filter returns every product linked to this category (possibly an empty array).
  const categoryProducts = products.filter((product) => product.categoryId === id);

  const handleAdd = (product: Product) => {
    Alert.alert('Cart coming soon', `${product.name} can't be added yet — the cart is coming soon!`);
  };

  const goBack = () => {
    if (router.canGoBack()) {
      router.back();
    } else {
      router.replace('/');
    }
  };

  return (
    <SafeAreaView style={styles.container} edges={['bottom', 'left', 'right']}>
      <Stack.Screen options={{ title: category?.name ?? 'Category' }} />

      {category ? (
        // State 1 & 2: valid category — list its products (or the empty message).
        <FlatList
          data={categoryProducts}
          keyExtractor={(item) => item.id}
          numColumns={2}
          columnWrapperStyle={styles.row}
          contentContainerStyle={styles.listContent}
          showsVerticalScrollIndicator={false}
          ListHeaderComponent={
            <View style={styles.header}>
              <Image
                source={{ uri: category.image }}
                style={styles.headerImage}
                resizeMode="cover"
                accessibilityLabel={category.name}
              />
              <View style={styles.headerText}>
                <Text style={styles.heading}>{category.name}</Text>
                <Text style={styles.count}>
                  {categoryProducts.length}{' '}
                  {categoryProducts.length === 1 ? 'product' : 'products'} available
                </Text>
              </View>
            </View>
          }
          renderItem={({ item }) => (
            <View style={styles.productWrapper}>
              <ProductCard product={item} onAdd={handleAdd} />
            </View>
          )}
          ListEmptyComponent={
            <View style={styles.emptyCard}>
              <Text style={styles.emptyEmoji}>📦</Text>
              <Text style={styles.emptyTitle}>Restocking soon</Text>
              <Text style={styles.emptyText}>
                {category.name} is a real category, but there are no items on the shelf right
                now. Check back after the next delivery!
              </Text>
            </View>
          }
        />
      ) : (
        // State 3: unknown category id — a different view, outside the FlatList.
        <View style={styles.notFound}>
          <Text style={styles.notFoundEmoji}>🧭</Text>
          <Text style={styles.notFoundTitle}>Category not found</Text>
          <Text style={styles.notFoundText}>
            We couldn&apos;t find a category with ID &quot;{id ?? ''}&quot;. It may have been
            moved or never existed.
          </Text>
          <Pressable
            style={styles.backButton}
            onPress={goBack}
            accessibilityRole="button"
            accessibilityLabel="Back to Home"
          >
            <Text style={styles.backButtonText}>Back to Home</Text>
          </Pressable>
        </View>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8FAFC',
  },
  listContent: {
    paddingHorizontal: 10,
    paddingTop: 16,
    paddingBottom: 24,
    flexGrow: 1,
  },
  row: {
    marginBottom: 12,
  },
  productWrapper: {
    flex: 1,
    maxWidth: '50%', // keeps a lone last card (odd count) at exactly half width
    paddingHorizontal: 6,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#EEF2FF',
    borderRadius: 18,
    padding: 12,
    marginHorizontal: 6,
    marginBottom: 16,
  },
  headerImage: {
    width: 64,
    height: 64,
    borderRadius: 14,
    backgroundColor: '#E0E7FF',
  },
  headerText: {
    flex: 1,
    marginLeft: 14,
  },
  heading: {
    fontSize: 22,
    fontWeight: '800',
    color: '#1E1B4B',
  },
  count: {
    fontSize: 13,
    color: '#4338CA',
    fontWeight: '600',
    marginTop: 2,
  },
  emptyCard: {
    marginHorizontal: 6,
    alignItems: 'center',
    padding: 24,
    borderRadius: 18,
    backgroundColor: '#FFF7ED',
    borderWidth: 1,
    borderColor: '#FED7AA',
  },
  emptyEmoji: {
    fontSize: 40,
  },
  emptyTitle: {
    fontSize: 18,
    fontWeight: '800',
    color: '#9A3412',
    marginTop: 8,
  },
  emptyText: {
    fontSize: 14,
    lineHeight: 20,
    color: '#7C2D12',
    textAlign: 'center',
    marginTop: 6,
  },
  notFound: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 32,
    backgroundColor: '#FFFFFF',
  },
  notFoundEmoji: {
    fontSize: 48,
  },
  notFoundTitle: {
    fontSize: 22,
    fontWeight: '800',
    color: '#1E1B4B',
    marginTop: 12,
  },
  notFoundText: {
    fontSize: 14,
    lineHeight: 20,
    color: '#475569',
    textAlign: 'center',
    marginTop: 8,
  },
  backButton: {
    marginTop: 20,
    backgroundColor: '#4338CA',
    paddingHorizontal: 22,
    paddingVertical: 12,
    borderRadius: 12,
  },
  backButtonText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '700',
  },
});
