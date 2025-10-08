import React, { useEffect, useState } from "react";
import { View, Text, FlatList, Image, Button, StyleSheet } from "react-native";
import { auth, db } from "../firebaseConfig";
import { ref, onValue, remove, update } from "firebase/database";
import AsyncStorage from "@react-native-async-storage/async-storage";

export default function CartScreen() {
  const [cart, setCart] = useState([]);
  const userId = auth.currentUser?.uid;

  useEffect(() => {
    const loadLocalCart = async () => {
      try {
        const data = await AsyncStorage.getItem("cart");
        if (data) setCart(JSON.parse(data));
      } catch (e) {
        console.log("Error loading local cart", e);
      }
    };
    loadLocalCart();
  }, []);

  useEffect(() => {
    if (!userId) return;
    const cartRef = ref(db, `carts/${userId}`);
    const unsubscribe = onValue(cartRef, (snapshot) => {
      const data = snapshot.val() || {};
      const cartItems = Object.values(data);
      setCart(cartItems);
      AsyncStorage.setItem("cart", JSON.stringify(cartItems));
    });
    return () => unsubscribe();
  }, [userId]);

  const handleRemove = (id) => {
    remove(ref(db, `carts/${userId}/${id}`));
  };

  const handleQtyChange = (id, qty) => {
    if (qty < 1) return;
    update(ref(db, `carts/${userId}/${id}`), { quantity: qty });
  };

  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Your Cart</Text>
      <FlatList
        data={cart}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Image source={{ uri: item.image }} style={styles.image} />
            <View style={{ flex: 1 }}>
              <Text numberOfLines={2}>{item.title}</Text>
              <Text style={styles.price}>R{item.price}</Text>
              <View style={styles.row}>
                <Button title="−" onPress={() => handleQtyChange(item.id, item.quantity - 1)} />
                <Text style={{ marginHorizontal: 8 }}>{item.quantity}</Text>
                <Button title="+" onPress={() => handleQtyChange(item.id, item.quantity + 1)} />
              </View>
              <Button title="Remove" color="red" onPress={() => handleRemove(item.id)} />
            </View>
          </View>
        )}
      />
      <Text style={styles.total}>Total: R{total.toFixed(2)}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 15, backgroundColor: "#fff" },
  title: { fontSize: 22, fontWeight: "bold", marginBottom: 10, textAlign: "center" },
  card: { flexDirection: "row", backgroundColor: "#f9f9f9", marginBottom: 10, padding: 10, borderRadius: 10 },
  image: { width: 70, height: 70, resizeMode: "contain", marginRight: 10 },
  price: { fontWeight: "bold", marginVertical: 5 },
  row: { flexDirection: "row", alignItems: "center" },
  total: { fontSize: 18, fontWeight: "bold", marginTop: 10, textAlign: "right" },
});
