import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Image, Alert, Linking, Modal, SafeAreaView } from 'react-native';
import { useState } from 'react';

const courses = [
  { 
    id: '1', 
    title: 'Bridal Mehendi Masterclass', 
    category: 'Beauty', 
    price: '₹499',
    image: require('../../assets/mehendi.png'),
    links: [
      'https://www.youtube.com/watch?v=Bk1XNMt2hFw',
      'https://www.youtube.com/watch?v=I8Si9z874MA'
    ]
  },
  { 
    id: '2', 
    title: 'Start a Tiffin Service', 
    category: 'Cooking', 
    price: '₹299',
    image: require('../../assets/cooking.png'),
    links: [
      'https://www.youtube.com/watch?v=_muhC_eL8Ec',
      'https://www.youtube.com/watch?v=tAm5bSKEDvQ'
    ]
  },
  { 
    id: '3', 
    title: 'Boutique Tailoring Basics', 
    category: 'Handicraft', 
    price: '₹350',
    image: require('../../assets/tailoring.png'),
    links: [
      'https://www.youtube.com/watch?v=OSv7GwqvDoI'
    ]
  },
  { 
    id: '4', 
    title: 'Professional Facial Techniques', 
    category: 'Beauty', 
    price: '₹599',
    image: require('../../assets/mehendi.png'), // using mehendi as proxy 
    links: [
      'https://www.youtube.com/watch?v=r0_Yp3EDqRE'
    ]
  },
  { 
    id: '5', 
    title: 'Baking Cakes for Orders', 
    category: 'Cooking', 
    price: '₹450',
    image: require('../../assets/cooking.png'), // proxy cooking image
    links: [
      'https://www.youtube.com/watch?v=62MOCMyPce0&list=PL1dleLLvCiHOrrj2lDtCDiU8oX-ySckf8'
    ]
  },
];

export default function Learn() {
  const [selectedCourse, setSelectedCourse] = useState<any>(null);

  return (
    <SafeAreaView style={{flex: 1, backgroundColor: '#F5F7FA'}}>
      <ScrollView style={styles.container}>
        <Text style={styles.headerTitle}>Upgrade Your Skills</Text>
        <Text style={styles.subtitle}>Learn from top professionals and start earning.</Text>
        
        {courses.map(course => (
          <TouchableOpacity 
            key={course.id} 
            style={styles.card}
            activeOpacity={0.95}
            onPress={() => setSelectedCourse(course)}
          >
            <Image source={course.image} style={styles.cardImage} />
            
            <View style={styles.cardImagePlaceholder}>
               <Text style={styles.categoryBadgeText}>{course.category}</Text>
            </View>

            <View style={styles.cardContent}>
              <Text style={styles.courseTitle}>{course.title}</Text>
              <View style={styles.priceRow}>
                <Text style={styles.price}>{course.price}</Text>
                <TouchableOpacity style={styles.enrollBtn} onPress={() => {
                  Alert.alert("Successfully Enrolled!", "You have bought the " + course.title + " course.");
                }}>
                  <Text style={styles.enrollBtnText}>Enroll Now</Text>
                </TouchableOpacity>
              </View>
            </View>
          </TouchableOpacity>
        ))}
      </ScrollView>

      <Modal visible={!!selectedCourse} animationType="slide" presentationStyle="pageSheet" onRequestClose={() => setSelectedCourse(null)}>
        {selectedCourse && (
          <SafeAreaView style={styles.modalContainer}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>{selectedCourse.title}</Text>
              <TouchableOpacity onPress={() => setSelectedCourse(null)} style={styles.closeBtn}>
                <Text style={styles.closeBtnText}>Close</Text>
              </TouchableOpacity>
            </View>
            <ScrollView style={styles.modalContent}>
              <Image source={selectedCourse.image} style={styles.modalImage} />
              <Text style={styles.modalSectionTitle}>Course Material</Text>
              {selectedCourse.links ? selectedCourse.links.map((link: string, index: number) => (
                <TouchableOpacity key={index} onPress={() => Linking.openURL(link)} style={styles.linkCard}>
                  <Text style={styles.linkText}>▶ Watch Video {index + 1}</Text>
                </TouchableOpacity>
              )) : (
                <Text>No videos available.</Text>
              )}
            </ScrollView>
          </SafeAreaView>
        )}
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F7FA',
    padding: 15,
  },
  headerTitle: {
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
    borderRadius: 15,
    marginBottom: 20,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 5,
    elevation: 3,
  },
  cardImage: {
    width: '100%',
    height: 160,
    position: 'absolute', // Underneath the gradient/badge
  },
  cardImagePlaceholder: {
    height: 160,
    backgroundColor: 'rgba(0,0,0,0.2)', // Dark tint so badge is readable
    justifyContent: 'flex-end',
    padding: 10,
  },
  categoryBadgeText: {
    backgroundColor: '#6C63FF',
    color: 'white',
    alignSelf: 'flex-start',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 10,
    fontSize: 12,
    fontWeight: 'bold',
  },
  cardContent: {
    padding: 15,
  },
  courseTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
  },
  priceRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 15,
  },
  price: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#6C63FF',
  },
  enrollBtn: {
    backgroundColor: '#6C63FF',
    paddingHorizontal: 20,
    paddingVertical: 8,
    borderRadius: 20,
  },
  enrollBtnText: {
    color: 'white',
    fontWeight: 'bold',
  },
  modalContainer: {
    flex: 1,
    backgroundColor: '#F5F7FA',
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    padding: 20,
    backgroundColor: 'white',
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: '#EEE',
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
    flex: 1,
  },
  closeBtn: {
    padding: 8,
    backgroundColor: '#FFE5E5',
    borderRadius: 8,
  },
  closeBtnText: {
    color: '#D8000C',
    fontWeight: 'bold',
  },
  modalContent: {
    padding: 20,
  },
  modalImage: {
    width: '100%',
    height: 200,
    borderRadius: 15,
    marginBottom: 20,
  },
  modalSectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 15,
    color: '#333',
  },
  linkCard: {
    backgroundColor: 'white',
    padding: 20,
    borderRadius: 10,
    marginBottom: 10,
    borderLeftWidth: 5,
    borderLeftColor: '#6C63FF',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 2,
  },
  linkText: {
    color: '#6C63FF',
    fontWeight: 'bold',
    fontSize: 16,
  }
});
