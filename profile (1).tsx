import { View, Text, StyleSheet, TouchableOpacity, Image, TextInput } from 'react-native';
import { useRouter } from 'expo-router';
import { useState, useEffect } from 'react';
import * as ImagePicker from 'expo-image-picker';
import { auth, db } from '../../firebaseConfig';
import { updateProfile } from 'firebase/auth';
import { collection, onSnapshot, query, orderBy } from 'firebase/firestore';

export default function Profile() {
  const router = useRouter();
  const [profilePic, setProfilePic] = useState<string | null>(auth.currentUser?.photoURL || null);
  const [name, setName] = useState(auth.currentUser?.displayName || 'Empowered Woman');
  const [isEditingName, setIsEditingName] = useState(false);
  const [email] = useState(auth.currentUser?.email || 'user@skill2sale.com');
  const [totalEarnings, setTotalEarnings] = useState(4500);

  useEffect(() => {
    try {
      const q = query(collection(db, "sold_skills"), orderBy("createdAt", "desc"));
      const unsubscribe = onSnapshot(q, (snapshot) => {
        let addedEarnings = 0;
        snapshot.forEach((doc) => {
          const data = doc.data();
          if (data.price) addedEarnings += parseFloat(data.price);
        });
        setTotalEarnings(4500 + addedEarnings);
      });
      return () => unsubscribe();
    } catch(err) {
      console.log("Cannot load real-time db from profile:", err);
    }
  }, []);

  const handleSetProfilePic = async () => {
    let result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ['images'],
      allowsEditing: true,
      aspect: [1, 1],
      quality: 1,
    });

    if (!result.canceled) {
      setProfilePic(result.assets[0].uri);
      if (auth.currentUser) {
         updateProfile(auth.currentUser, { photoURL: result.assets[0].uri }).catch(console.error);
      }
    }
  };

  const handleSaveName = () => {
    setIsEditingName(false);
    if (auth.currentUser) {
      updateProfile(auth.currentUser, { displayName: name }).catch(console.error);
    }
  };

  const handleLogout = () => {
    // Instant clean logout
    router.replace('/');
  };

  return (
    <View style={styles.container}>
      <View style={styles.profileHeader}>
        <TouchableOpacity style={styles.avatarPlaceholder} onPress={handleSetProfilePic}>
          {profilePic ? (
             <Image source={{ uri: profilePic }} style={styles.avatarImage} />
          ) : (
             <Text style={styles.avatarInitials}>ME</Text>
          )}
        </TouchableOpacity>
        {isEditingName ? (
           <TextInput 
             style={styles.nameInput}
             value={name}
             onChangeText={setName}
             onBlur={handleSaveName}
             onSubmitEditing={handleSaveName}
             autoFocus
           />
        ) : (
           <TouchableOpacity onPress={() => setIsEditingName(true)}>
             <Text style={styles.name}>{name} ✎</Text>
           </TouchableOpacity>
        )}
        <Text style={styles.email}>Email: {email}</Text>
        <Text style={styles.email}>Password: ********</Text>
      </View>

      <View style={styles.statsContainer}>
        <View style={styles.statBox}>
          <Text style={styles.statValue}>15</Text>
          <Text style={styles.statLabel}>Orders</Text>
        </View>
        <View style={styles.divider} />
        <View style={styles.statBox}>
          <Text style={styles.statValue}>₹ {totalEarnings.toFixed(2)}</Text>
          <Text style={styles.statLabel}>Financial Profit</Text>
        </View>
      </View>

      <View style={styles.menu}>
        <TouchableOpacity style={styles.menuItem}>
          <Text style={styles.menuText}>Edit Profile</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.menuItem}>
          <Text style={styles.menuText}>Account Settings</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.menuItem}>
          <Text style={styles.menuText}>Help & Support</Text>
        </TouchableOpacity>
        <TouchableOpacity style={[styles.menuItem, styles.logoutBtn]} onPress={handleLogout}>
          <Text style={styles.logoutText}>Logout</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F7FA',
  },
  profileHeader: {
    backgroundColor: '#6C63FF',
    padding: 40,
    alignItems: 'center',
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
  },
  avatarPlaceholder: {
    width: 80,
    height: 80,
    backgroundColor: 'white',
    borderRadius: 40,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 15,
  },
  avatarInitials: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#6C63FF',
  },
  avatarImage: {
    width: 80,
    height: 80,
    borderRadius: 40,
  },
  name: {
    fontSize: 22,
    fontWeight: 'bold',
    color: 'white',
  },
  nameInput: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#333',
    backgroundColor: '#fff',
    paddingHorizontal: 10,
    borderRadius: 5,
    minWidth: 150,
    textAlign: 'center',
    marginBottom: 5,
  },
  email: {
    color: '#E0E0FF',
    marginTop: 5,
  },
  statsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-evenly',
    alignItems: 'center',
    backgroundColor: 'white',
    marginHorizontal: 20,
    marginTop: -25,
    paddingVertical: 15,
    borderRadius: 15,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 5,
    elevation: 3,
  },
  statBox: {
    alignItems: 'center',
  },
  statValue: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#6C63FF',
  },
  statLabel: {
    fontSize: 14,
    color: '#777',
    marginTop: 2,
  },
  divider: {
    width: 1,
    height: '70%',
    backgroundColor: '#EEE',
  },
  menu: {
    marginTop: 30,
    paddingHorizontal: 20,
  },
  menuItem: {
    backgroundColor: 'white',
    padding: 20,
    borderRadius: 15,
    marginBottom: 15,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 2,
  },
  menuText: {
    fontSize: 16,
    color: '#333',
    fontWeight: '600',
  },
  logoutBtn: {
    marginTop: 20,
    backgroundColor: '#FFEEEC',
    borderWidth: 1,
    borderColor: '#dc3545',
  },
  logoutText: {
    fontSize: 16,
    color: '#dc3545',
    fontWeight: 'bold',
    textAlign: 'center',
  }
});
