import { Stack, useLocalSearchParams, useRouter } from 'expo-router';
import { Alert, Image, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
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
        <ScrollView contentContainerStyle={styles.content}>
          <Image
            source={{ uri: category.image }}
            style={styles.banner}
            resizeMode="cover"
            accessibilityLabel={category.name}
          />
          <Text style={styles.heading}>{category.name}</Text>
          <Text style={styles.meta}>
            {categoryProducts.length} {categoryProducts.length === 1 ? 'product' : 'products'}{' '}
            available
          </Text>

          {categoryProducts.length > 0 ? (
            <View style={styles.productGrid}>
              {categoryProducts.map((product) => (
                <View key={product.id} style={styles.productWrapper}>
                  <ProductCard product={product} onAdd={handleAdd} />
                </View>
              ))}
            </View>
          ) : (
            <View style={styles.placeholderCard}>
              <Text style={styles.placeholderTitle}>📦 Restocking soon</Text>
              <Text style={styles.placeholderText}>
                There are no {category.name} items on the shelf right now. Check back later!
              </Text>
            </View>
          )}
        </ScrollView>
      ) : (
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
    backgroundColor: '#FFFFFF',
  },
  content: {
    padding: 20,
  },
  banner: {
    width: '100%',
    aspectRatio: 16 / 9,
    borderRadius: 18,
    backgroundColor: '#EEF2FF',
  },
  heading: {
    fontSize: 26,
    fontWeight: '800',
    color: '#1E1B4B',
    marginTop: 16,
  },
  meta: {
    fontSize: 13,
    color: '#64748B',
    marginTop: 4,
  },
  productGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginTop: 16,
    marginHorizontal: -6,
    rowGap: 12,
  },
  productWrapper: {
    width: '50%',
    paddingHorizontal: 6,
  },
  placeholderCard: {
    marginTop: 20,
    padding: 16,
    borderRadius: 16,
    backgroundColor: '#EEF2FF',
  },
  placeholderTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#3730A3',
  },
  placeholderText: {
    fontSize: 14,
    lineHeight: 20,
    color: '#475569',
    marginTop: 4,
  },
  notFound: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 32,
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
