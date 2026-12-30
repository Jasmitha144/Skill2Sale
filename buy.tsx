import { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Alert } from 'react-native';
import { collection, onSnapshot, query, orderBy } from 'firebase/firestore';
import { db } from '../../firebaseConfig';

export default function Buy() {
  const [services, setServices] = useState<any[]>([]);

  useEffect(() => {
    try {
      const q = query(collection(db, "sold_skills"), orderBy("createdAt", "desc"));
      const unsubscribe = onSnapshot(q, (snapshot) => {
        let items: any[] = [];
        snapshot.forEach((doc) => {
          items.push({ id: doc.id, ...doc.data() });
        });
        setServices(items);
      });
      return () => unsubscribe();
    } catch(err) {
      console.log(err);
    }
  }, []);

  const handleBook = (title: string) => {
    Alert.alert("Service Booked!", `You have successfully booked "${title}"! The provider will contact you shortly to confirm details.`);
  };

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.header}>Available Services</Text>
      <Text style={styles.subtitle}>Book amazing services hosted by talented providers in your community.</Text>

      {services.map(service => (
        <View key={service.id} style={styles.card}>
          <Text style={styles.serviceTitle}>{service.title}</Text>
          <Text style={styles.serviceDescription}>{service.description}</Text>
          <View style={styles.footerRow}>
            <Text style={styles.price}>₹{service.price}</Text>
            <TouchableOpacity style={styles.bookBtn} onPress={() => handleBook(service.title)}>
              <Text style={styles.bookBtnText}>Book Now</Text>
            </TouchableOpacity>
          </View>
        </View>
      ))}

      {services.length === 0 && (
        <Text style={styles.emptyText}>No services available yet.</Text>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F7FA',
    padding: 15,
  },
  header: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#333',
  },
  subtitle: {
    fontSize: 14,
    color: '#777',
    marginBottom: 20,
    marginTop: 5,
  },
  card: {
    backgroundColor: 'white',
    padding: 20,
    borderRadius: 15,
    marginBottom: 15,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 5,
    elevation: 3,
  },
  serviceTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 5,
  },
  serviceDescription: {
    fontSize: 14,
    color: '#666',
    marginBottom: 15,
  },
  footerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderTopWidth: 1,
    borderTopColor: '#EEE',
    paddingTop: 15,
  },
  price: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#FF6584',
  },
  bookBtn: {
    backgroundColor: '#FF6584',
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 10,
  },
  bookBtnText: {
    color: 'white',
    fontWeight: 'bold',
  },
  emptyText: {
    textAlign: 'center',
    marginTop: 50,
    color: '#999',
    fontSize: 16,
  }
});
