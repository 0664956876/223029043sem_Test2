import React, { useEffect, useState, useLayoutEffect } from "react";
import { View, Text, FlatList, Image, TouchableOpacity, ActivityIndicator, StyleSheet, Button } from "react-native";

export default function ProductList({ navigation }) {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [loading, setLoading] = useState(true);

  const fetchProducts = async (category = null) => {
    setLoading(true);
    try {
      const url = category
        ? `https://fakestoreapi.com/products/category/${category}`
        : "https://fakestoreapi.com/products";
      const res = await fetch(url);
      const data = await res.json();
      setProducts(data);
    } catch (e) {
      console.log("Error fetching products", e);
    } finally {
      setLoading(false);
    }
  };

  const fetchCategories = async () => {
    const res = await fetch("https://fakestoreapi.com/products/categories");
    const data = await res.json();
    setCategories(data);
  };

  useEffect(() => {
    fetchCategories();
    fetchProducts();
  }, []);

  useLayoutEffect(() => {
    navigation.setOptions({
      headerRight: () => <Button title="Cart" onPress={() => navigation.navigate("Cart")} />,
    });
  }, [navigation]);

  if (loading) return <ActivityIndicator size="large" style={{ marginTop: 50 }} />;

  return (
    <View style={styles.container}>
      <Text style={styles.title}>ShopEZ Products</Text>
      <FlatList
        horizontal
        data={categories}
        keyExtractor={(item) => item}
        renderItem={({ item }) => (
          <Button
            title={item}
            color={selectedCategory === item ? "green" : "gray"}
            onPress={() => {
              setSelectedCategory(item);
              fetchProducts(item);
            }}
          />
        )}
        style={{ marginBottom: 10 }}
      />
      <FlatList
        data={products}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <TouchableOpacity style={styles.card} onPress={() => navigation.navigate("ProductDetail", { product: item })}>
            <Image source={{ uri: item.image }} style={styles.image} />
            <View style={{ flex: 1 }}>
              <Text numberOfLines={2} style={styles.name}>{item.title}</Text>
              <Text style={styles.price}>R{item.price}</Text>
            </View>
          </TouchableOpacity>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 10, backgroundColor: "#fff" },
  title: { fontSize: 24, fontWeight: "bold", marginBottom: 10, textAlign: "center" },
  card: { flexDirection: "row", backgroundColor: "#f8f8f8", marginBottom: 10, padding: 10, borderRadius: 10 },
  image: { width: 80, height: 80, marginRight: 10, resizeMode: "contain" },
  name: { fontSize: 14, fontWeight: "500" },
  price: { fontSize: 16, fontWeight: "bold", marginTop: 4 },
});
