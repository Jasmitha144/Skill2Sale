import { useState } from 'react';
import { View, Text, StyleSheet, TextInput, TouchableOpacity, ScrollView, Alert, Modal, FlatList } from 'react-native';
import { collection, addDoc } from 'firebase/firestore';
import { db, auth } from '../../firebaseConfig';

const LEARN_SKILLS = [
  'Bridal Mehendi Masterclass',
  'Start a Tiffin Service',
  'Boutique Tailoring Basics',
  'Professional Facial Techniques',
  'Baking Cakes for Orders'
];

export default function Sell() {
  const [title, setTitle] = useState('');
  const [showDropdown, setShowDropdown] = useState(false);
  const [description, setDescription] = useState('');
  const [price, setPrice] = useState('');

  const handlePostSkill = async () => {
    if (!title || !price || !description) {
      Alert.alert("Missing Fields", "Please complete all fields.");
      return;
    }

    try {
      // STORE IN DATABASE
      await addDoc(collection(db, "sold_skills"), {
        title: title,
        description: description,
        price: price,
        author: auth.currentUser?.email || "Anonymous Empowered Woman",
        createdAt: new Date().toISOString()
      });

      Alert.alert("Database Success!", "Your service is actually stored in Firebase now!");
      setTitle('');
      setDescription('');
      setPrice('');
    } catch(err: any) {
      console.log("DB Error", err);
      Alert.alert("Database Error", err.message);
    }
  };

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.header}>Offer a Service</Text>
      <Text style={styles.subtitle}>Unlock the value of the skills you already have.</Text>
      
      <View style={styles.formCard}>
        <Text style={styles.label}>Service Title</Text>
        <TouchableOpacity 
          style={[styles.input, { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }]} 
          onPress={() => setShowDropdown(true)}
        >
          <Text style={{ fontSize: 16, color: title ? '#000' : '#999' }}>
            {title || 'Select a skill from Learn Module'}
          </Text>
          <Text style={{ fontSize: 16, color: '#999' }}>▼</Text>
        </TouchableOpacity>

        <Text style={styles.label}>Service Details</Text>
        <TextInput 
          style={[styles.input, styles.textArea]} 
          placeholder="Describe your service (e.g., Pure veg lunch box...)"
          multiline
          numberOfLines={4}
          value={description}
          onChangeText={setDescription}
        />

        <Text style={styles.label}>Price (₹)</Text>
        <TextInput 
          style={styles.input} 
          placeholder="e.g. 150 per meal"
          keyboardType="numeric"
          value={price}
          onChangeText={setPrice}
        />

        <TouchableOpacity style={styles.submitBtn} onPress={handlePostSkill}>
          <Text style={styles.submitText}>Save to Database</Text>
        </TouchableOpacity>
      </View>

      <Modal visible={showDropdown} transparent={true} animationType="fade" onRequestClose={() => setShowDropdown(false)}>
        <TouchableOpacity style={styles.modalOverlay} activeOpacity={1} onPressOut={() => setShowDropdown(false)}>
          <View style={styles.dropdownContainer}>
            <FlatList
              data={LEARN_SKILLS}
              keyExtractor={(item) => item}
              renderItem={({ item }) => (
                <TouchableOpacity 
                  style={styles.dropdownItem} 
                  onPress={() => {
                    setTitle(item);
                    setShowDropdown(false);
                  }}
                >
                  <Text style={styles.dropdownItemText}>{item}</Text>
                </TouchableOpacity>
              )}
            />
          </View>
        </TouchableOpacity>
      </Modal>

    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F7FA',
    padding: 20,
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
  formCard: {
    backgroundColor: 'white',
    padding: 20,
    borderRadius: 15,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 5,
    elevation: 3,
  },
  label: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#555',
    marginBottom: 5,
    marginTop: 10,
  },
  input: {
    backgroundColor: '#F0F0F0',
    padding: 15,
    borderRadius: 10,
    fontSize: 16,
  },
  textArea: {
    height: 100,
    textAlignVertical: 'top',
  },
  submitBtn: {
    backgroundColor: '#FF6584',
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 25,
  },
  submitText: {
    color: 'white',
    fontSize: 18,
    fontWeight: 'bold',
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  dropdownContainer: {
    width: '80%',
    backgroundColor: 'white',
    borderRadius: 15,
    paddingVertical: 10,
    elevation: 5,
    shadowColor: '#000',
    shadowOpacity: 0.2,
    shadowRadius: 10,
  },
  dropdownItem: {
    padding: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#EEE',
  },
  dropdownItemText: {
    fontSize: 16,
    color: '#333',
  }
});
