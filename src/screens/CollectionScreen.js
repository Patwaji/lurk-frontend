import React from 'react';
import { StyleSheet, View, Text, TouchableOpacity, ScrollView, Dimensions } from 'react-native';

const { width } = Dimensions.get('window');

export default function CollectionScreen({ navigation }) {
  // Sample collection data
  const collection = [
    { id: 1, name: 'Common Lizard', emoji: '🦎', points: 45, discovered: true },
    { id: 2, name: 'Red Fox', emoji: '🦊', points: 80, discovered: true },
    { id: 3, name: 'European Badger', emoji: '🦡', points: 120, discovered: true },
    { id: 4, name: 'Wild Boar', emoji: '🐗', points: 100, discovered: false },
    { id: 5, name: 'Roe Deer', emoji: '🦌', points: 150, discovered: false },
    { id: 6, name: 'European Hedgehog', emoji: '🦔', points: 60, discovered: false },
  ];

  const totalPoints = collection
    .filter(item => item.discovered)
    .reduce((sum, item) => sum + item.points, 0);

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.title}>My Collection</Text>
        <Text style={styles.totalPoints}>Total Points: {totalPoints}</Text>
      </View>

      {/* Collection Grid */}
      <ScrollView contentContainerStyle={styles.collectionGrid}>
        {collection.map((item) => (
          <View 
            key={item.id} 
            style={[
              styles.collectionItem,
              !item.discovered && styles.undiscoveredItem
            ]}
          >
            <Text style={styles.emoji}>
              {item.discovered ? item.emoji : '❓'}
            </Text>
            <Text style={styles.itemName}>
              {item.discovered ? item.name : '???'}
            </Text>
            {item.discovered && (
              <Text style={styles.itemPoints}>{item.points} pts</Text>
            )}
          </View>
        ))}
      </ScrollView>

      {/* Back to Camera Button */}
      <View style={styles.footer}>
        <TouchableOpacity 
          style={styles.backButton}
          onPress={() => navigation.navigate('Camera')}
        >
          <Text style={styles.backButtonText}>📷 Back to Camera</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0a0a0a',
  },
  header: {
    padding: 20,
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: '#333333',
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#ffffff',
    marginBottom: 5,
  },
  totalPoints: {
    fontSize: 18,
    color: '#4CAF50',
    fontWeight: 'bold',
  },
  collectionGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    padding: 15,
    justifyContent: 'space-between',
  },
  collectionItem: {
    width: (width - 45) / 2,
    backgroundColor: '#1a1a2a',
    borderRadius: 15,
    padding: 20,
    alignItems: 'center',
    marginBottom: 15,
    borderWidth: 2,
    borderColor: '#333333',
  },
  undiscoveredItem: {
    opacity: 0.6,
    borderColor: '#222222',
  },
  emoji: {
    fontSize: 40,
    marginBottom: 10,
  },
  itemName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#ffffff',
    textAlign: 'center',
    marginBottom: 5,
  },
  itemPoints: {
    fontSize: 14,
    color: '#4CAF50',
    fontWeight: 'bold',
  },
  footer: {
    padding: 20,
    borderTopWidth: 1,
    borderTopColor: '#333333',
  },
  backButton: {
    backgroundColor: '#4CAF50',
    paddingVertical: 15,
    paddingHorizontal: 30,
    borderRadius: 8,
    alignItems: 'center',
  },
  backButtonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: 'bold',
  },
});
