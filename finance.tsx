import { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { collection, onSnapshot, query, orderBy } from 'firebase/firestore';
import { db } from '../../firebaseConfig';

export default function Finance() {
  const [newTransactions, setNewTransactions] = useState<any[]>([]);
  const [totalEarnings, setTotalEarnings] = useState(4500); // 4500 is your previous history

  useEffect(() => {
    // If db fails because they didn't setup rules, it just stays empty visually
    try {
      const q = query(collection(db, "sold_skills"), orderBy("createdAt", "desc"));
      const unsubscribe = onSnapshot(q, (snapshot) => {
        let items: any[] = [];
        let addedEarnings = 0;
        snapshot.forEach((doc) => {
          const data = doc.data();
          items.push({ id: doc.id, ...data });
          if (data.price) addedEarnings += parseFloat(data.price);
        });
        setNewTransactions(items);
        setTotalEarnings(4500 + addedEarnings);
      });
      return () => unsubscribe();
    } catch(err) {
      console.log("Cannot load real-time db:", err);
    }
  }, []);

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Total Monthly Earnings</Text>
        <Text style={styles.balance}>₹{totalEarnings.toFixed(2)}</Text>
      </View>

      <Text style={styles.sectionTitle}>Recent Transactions</Text>
      
      <View style={styles.card}>
        {/* DYNAMIC DB TRANSACTIONS FROM SELL TAB */}
        {newTransactions.map((item, index) => (
          <View key={item.id} style={[styles.transaction, index > 0 && styles.borderTop]}>
            <View>
              <Text style={styles.transactionTitle}>{item.title}</Text>
              <Text style={styles.transactionDate}>Just Now</Text>
            </View>
            <Text style={styles.amountPositive}>+₹{parseFloat(item.price).toFixed(2)}</Text>
          </View>
        ))}

        {/* STATIC HISTORY TRANSACTIONS */}
        <View style={[styles.transaction, newTransactions.length > 0 && styles.borderTop]}>
          <View>
            <Text style={styles.transactionTitle}>Bridal Mehendi Order</Text>
            <Text style={styles.transactionDate}>Today, 10:00 AM</Text>
          </View>
          <Text style={styles.amountPositive}>+₹1,500.00</Text>
        </View>

        <View style={[styles.transaction, styles.borderTop]}>
          <View>
            <Text style={styles.transactionTitle}>Platform Fee</Text>
            <Text style={styles.transactionDate}>Today, 10:00 AM</Text>
          </View>
          <Text style={styles.amountNegative}>-₹75.00</Text>
        </View>

        <View style={[styles.transaction, styles.borderTop]}>
          <View>
            <Text style={styles.transactionTitle}>Weekly Tiffin Subscription</Text>
            <Text style={styles.transactionDate}>Yesterday</Text>
          </View>
          <Text style={styles.amountPositive}>+₹800.00</Text>
        </View>

        <View style={[styles.transaction, styles.borderTop]}>
          <View>
            <Text style={styles.transactionTitle}>Suit Stitching Order</Text>
            <Text style={styles.transactionDate}>2 days ago</Text>
          </View>
          <Text style={styles.amountPositive}>+₹450.00</Text>
        </View>
      </View>

    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F7FA',
  },
  header: {
    backgroundColor: '#6C63FF',
    padding: 30,
    alignItems: 'center',
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
  },
  headerTitle: {
    color: '#E0E0FF',
    fontSize: 16,
  },
  balance: {
    color: 'white',
    fontSize: 40,
    fontWeight: 'bold',
    marginTop: 5,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    margin: 20,
    color: '#333',
  },
  card: {
    backgroundColor: 'white',
    marginHorizontal: 20,
    borderRadius: 15,
    padding: 15,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 5,
    elevation: 3,
  },
  transaction: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 15,
  },
  borderTop: {
    borderTopWidth: 1,
    borderTopColor: '#EEE',
  },
  transactionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
  },
  transactionDate: {
    color: '#888',
    marginTop: 5,
  },
  amountPositive: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#28a745',
  },
  amountNegative: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#dc3545',
  }
});
