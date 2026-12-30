import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';
import { FontAwesome } from '@expo/vector-icons';

export default function Home() {
  const router = useRouter();

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.greeting}>Welcome back!</Text>
        <Text style={styles.subtitle}>Let's grow your independence today.</Text>
      </View>

      <View style={styles.statsContainer}>
        <View style={styles.statCard}>
          <FontAwesome name="inr" size={24} color="#6C63FF" />
          <Text style={styles.statValue}>₹4,500</Text>
          <Text style={styles.statLabel}>Monthly Earnings</Text>
        </View>
        <View style={styles.statCard}>
          <FontAwesome name="star" size={24} color="#6C63FF" />
          <Text style={styles.statValue}>4.9</Text>
          <Text style={styles.statLabel}>Client Rating</Text>
        </View>
      </View>

      <Text style={styles.sectionTitle}>Discover Categories</Text>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.categoriesScroll}>
        <TouchableOpacity style={styles.categoryBadge} onPress={() => router.push('/(tabs)/learn')}><Text style={styles.categoryText}>💄 Beauty & Facial</Text></TouchableOpacity>
        <TouchableOpacity style={styles.categoryBadge} onPress={() => router.push('/(tabs)/learn')}><Text style={styles.categoryText}>🍲 Tiffin Services</Text></TouchableOpacity>
        <TouchableOpacity style={styles.categoryBadge} onPress={() => router.push('/(tabs)/learn')}><Text style={styles.categoryText}>🧵 Tailoring</Text></TouchableOpacity>
        <TouchableOpacity style={styles.categoryBadge} onPress={() => router.push('/(tabs)/learn')}><Text style={styles.categoryText}>🎨 Handicrafts</Text></TouchableOpacity>
      </ScrollView>

      <Text style={styles.sectionTitle}>Quick Actions</Text>
      
      <View style={styles.grid}>
        <TouchableOpacity style={styles.actionCard} onPress={() => router.push('/(tabs)/learn')}>
          <FontAwesome name="graduation-cap" size={32} color="white" />
          <Text style={styles.actionText}>Learn a Skill</Text>
        </TouchableOpacity>
        
        <TouchableOpacity style={[styles.actionCard, {backgroundColor: '#FF6584'}]} onPress={() => router.push('/(tabs)/sell')}>
          <FontAwesome name="briefcase" size={32} color="white" />
          <Text style={styles.actionText}>Offer a Service</Text>
        </TouchableOpacity>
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
    padding: 20,
    backgroundColor: '#6C63FF',
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
    marginBottom: 20,
  },
  greeting: {
    fontSize: 28,
    fontWeight: 'bold',
    color: 'white',
    marginTop: 10,
  },
  subtitle: {
    fontSize: 16,
    color: '#E0E0FF',
    marginTop: 5,
  },
  statsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingHorizontal: 20,
    marginBottom: 20,
  },
  statCard: {
    backgroundColor: 'white',
    padding: 20,
    borderRadius: 15,
    width: '45%',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 5,
    elevation: 3,
  },
  statValue: {
    fontSize: 22,
    fontWeight: 'bold',
    marginTop: 10,
    color: '#333',
  },
  statLabel: {
    color: '#888',
    marginTop: 5,
    fontSize: 12,
  },
  categoriesScroll: {
    paddingHorizontal: 20,
    marginBottom: 20,
  },
  categoryBadge: {
    backgroundColor: 'white',
    paddingHorizontal: 15,
    paddingVertical: 10,
    borderRadius: 20,
    marginRight: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
    borderWidth: 1,
    borderColor: '#EEE',
  },
  categoryText: {
    color: '#6C63FF',
    fontWeight: 'bold',
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginLeft: 20,
    marginBottom: 15,
    color: '#333',
  },
  grid: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingHorizontal: 15,
    marginBottom: 30,
  },
  actionCard: {
    backgroundColor: '#6C63FF',
    padding: 20,
    borderRadius: 15,
    width: '45%',
    alignItems: 'center',
    justifyContent: 'center',
    height: 120,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 5,
    elevation: 4,
  },
  actionText: {
    color: 'white',
    fontWeight: 'bold',
    marginTop: 10,
    fontSize: 16,
  }
});
