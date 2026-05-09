import React, { useState, useEffect } from 'react';
import { StyleSheet, View, Text, Animated, Image, Dimensions } from 'react-native';

const { width, height } = Dimensions.get('window');

export default function RevealScreen({ navigation }) {
  const [showPoints, setShowPoints] = useState(false);
  const [points, setPoints] = useState(0);
  
  // Animation values
  const photoAnim = new Animated.Value(0);
  const nameAnim = new Animated.Value(0);
  const factAnim = new Animated.Value(0);
  const pointsAnim = new Animated.Value(0);

  useEffect(() => {
    // Animate photo in
    Animated.timing(photoAnim, {
      toValue: 1,
      duration: 800,
      useNativeDriver: false,
    }).start();

    // Animate species name
    setTimeout(() => {
      Animated.timing(nameAnim, {
        toValue: 1,
        duration: 600,
        useNativeDriver: false,
      }).start();
    }, 400);

    // Animate fun fact
    setTimeout(() => {
      Animated.timing(factAnim, {
        toValue: 1,
        duration: 600,
        useNativeDriver: false,
      }).start();
    }, 800);

    // Show points and navigate to reward screen
    setTimeout(() => {
      setShowPoints(true);
      setPoints(45); // Calculate based on species rarity
      
      setTimeout(() => {
        navigation.navigate('Reward');
      }, 2000);
    }, 1200);
  }, []);

  const photoStyle = {
    opacity: photoAnim,
    transform: [
      {
        scale: photoAnim.interpolate({
          inputRange: [0, 1],
          outputRange: [0.8, 1],
        }),
      },
    ],
  };

  const nameStyle = {
    opacity: nameAnim,
    transform: [
      {
        translateY: nameAnim.interpolate({
          inputRange: [0, 1],
          outputRange: [20, 0],
        }),
      },
    ],
  };

  const factStyle = {
    opacity: factAnim,
    transform: [
      {
        translateY: factAnim.interpolate({
          inputRange: [0, 1],
          outputRange: [20, 0],
        }),
      },
    ],
  };

  const pointsStyle = {
    opacity: pointsAnim,
    transform: [
      {
        scale: pointsAnim.interpolate({
          inputRange: [0, 1],
          outputRange: [0.5, 1],
        }),
      },
    ],
  };

  return (
    <View style={styles.container}>
      {/* Large Capture Photo */}
      <Animated.View style={[styles.photoContainer, photoStyle]}>
        <View style={styles.photoPlaceholder}>
          <Text style={styles.photoEmoji}>🦎</Text>
        </View>
      </Animated.View>

      {/* Species Name and Scientific Name */}
      <Animated.View style={[styles.speciesContainer, nameStyle]}>
        <Text style={styles.speciesName}>Common Lizard</Text>
        <Text style={styles.scientificName}>Lacerta agilis</Text>
      </Animated.View>

      {/* Fun/Weird Fact */}
      <Animated.View style={[styles.factContainer, factStyle]}>
        <Text style={styles.factText}>
          🤔 Common lizards can run on water for up to 30 minutes using their skin as a flotation device!
        </Text>
      </Animated.View>

      {/* Points Animation */}
      {showPoints && (
        <Animated.View style={[styles.pointsContainer, pointsStyle]}>
          <Text style={styles.pointsLabel}>Points Earned</Text>
          <Animated.Text style={styles.pointsNumber}>
            {points}
          </Animated.Text>
          <Text style={styles.pointsBreakdown}>
            Species: 25 | Effort: 20
          </Text>
        </Animated.View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0a0a0a',
    alignItems: 'center',
    justifyContent: 'center',
  },
  photoContainer: {
    width: width * 0.8,
    height: height * 0.4,
    borderRadius: 20,
    backgroundColor: '#1a1a2a',
    marginBottom: 30,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.3,
    shadowRadius: 20,
    elevation: 10,
  },
  photoPlaceholder: {
    fontSize: 60,
    color: '#ffffff',
  },
  speciesContainer: {
    alignItems: 'center',
    marginBottom: 20,
  },
  speciesName: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#ffffff',
    marginBottom: 5,
  },
  scientificName: {
    fontSize: 18,
    color: '#cccccc',
    fontStyle: 'italic',
  },
  factContainer: {
    width: width * 0.85,
    backgroundColor: '#1a1a2a',
    padding: 20,
    borderRadius: 15,
    alignItems: 'center',
    marginBottom: 30,
  },
  factText: {
    fontSize: 16,
    color: '#ffffff',
    textAlign: 'center',
    lineHeight: 22,
  },
  pointsContainer: {
    alignItems: 'center',
    backgroundColor: '#4CAF50',
    paddingVertical: 20,
    paddingHorizontal: 30,
    borderRadius: 15,
    marginTop: 20,
  },
  pointsLabel: {
    fontSize: 14,
    color: '#ffffff',
    marginBottom: 10,
  },
  pointsNumber: {
    fontSize: 48,
    fontWeight: 'bold',
    color: '#ffffff',
  },
  pointsBreakdown: {
    fontSize: 14,
    color: '#e8f5e8',
    marginTop: 5,
  },
});
