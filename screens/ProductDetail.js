import React from "react";
import { View, Text, Image, Button, StyleSheet } from "react-native";
import { auth, db } from "../firebaseConfig";
import { ref, set } from "firebase/database";

export default function ProductDetail({ route, navigation }) {
  const { product } = route.params;

  const handleAddToCart = () => {
    const user = auth.currentUser;
    if (!user) {
      alert("Please log in first");
      return;
    }
    const cartRef = ref(db, `carts/${user.uid}/${product.id}`);
    const cartItem = { id: product.id, title: product.title, price: product.price, image: product.image, quantity: 1 };
    set(cartRef, cartItem)
      .then(() => alert("Added to cart!"))
      .catch((err) => alert(err.message));
  };

  return (
    <View style={styles.container}>
      <Image source={{ uri: product.image }} style={styles.image} />
      <Text style={styles.title}>{product.title}</Text>
      <Text style={styles.price}>R{product.price}</Text>
      <Text style={styles.desc}>{product.description}</Text>
      <Button title="Add to Cart" onPress={handleAddToCart} />
      <Button title="Back to Products" onPress={() => navigation.goBack()} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 15, backgroundColor: "#fff" },
  image: { width: "100%", height: 250, resizeMode: "contain", marginBottom: 20 },
  title: { fontSize: 20, fontWeight: "bold", marginBottom: 10 },
  price: { fontSize: 18, color: "green", marginBottom: 10 },
  desc: { fontSize: 14, color: "#555", marginBottom: 20 },
});
