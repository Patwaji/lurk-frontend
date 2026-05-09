import React, { useState, useEffect } from 'react';
import { StyleSheet, View, Text, Animated, TouchableOpacity, Dimensions } from 'react-native';

const { width, height } = Dimensions.get('window');

export default function RewardScreen({ navigation }) {
  const [animatedPoints, setAnimatedPoints] = useState(0);
  const [showCTA, setShowCTA] = useState(false);
  
  // Animation values
  const photoScaleAnim = new Animated.Value(1);
  const pointsCountAnim = new Animated.Value(0);
  const ctaAnim = new Animated.Value(0);

  useEffect(() => {
    // Animate points counting up
    const pointsInterval = setInterval(() => {
      setAnimatedPoints(prev => {
        if (prev >= 45) {
          clearInterval(pointsInterval);
          setShowCTA(true);
          return 45;
        }
        return prev + 1;
      });
    }, 50);

    // Animate photo smaller
    Animated.timing(photoScaleAnim, {
      toValue: 0.8,
      duration: 500,
      useNativeDriver: false,
    }).start();

    // Animate CTA button
    setTimeout(() => {
      Animated.timing(ctaAnim, {
        toValue: 1,
        duration: 400,
        useNativeDriver: false,
      }).start();
    }, 1500);

    return () => clearInterval(pointsInterval);
  }, []);

  const photoStyle = {
    transform: [
      {
        scale: photoScaleAnim,
      },
    ],
  };

  const pointsNumberStyle = {
    transform: [
      {
        scale: pointsCountAnim.interpolate({
          inputRange: [0, 1],
          outputRange: [0.5, 1],
        }),
      },
    ],
  };

  const ctaStyle = {
    opacity: ctaAnim,
    transform: [
      {
        translateY: ctaAnim.interpolate({
          inputRange: [0, 1],
          outputRange: [20, 0],
        }),
      },
    ],
  };

  return (
    <View style={styles.container}>
      {/* Photo (smaller now) */}
      <Animated.View style={[styles.photoContainer, photoStyle]}>
        <View style={styles.photoPlaceholder}>
          <Text style={styles.photoEmoji}>🦎</Text>
        </View>
      </Animated.View>

      {/* Large Bold Points Number */}
      <View style={styles.pointsSection}>
        <Text style={styles.pointsLabel}>Total Points</Text>
        <Animated.Text style={[styles.pointsNumber, pointsNumberStyle]}>
          {animatedPoints}
        </Animated.Text>
        
        {/* Points Breakdown */}
        <View style={styles.pointsBreakdown}>
          <View style={styles.breakdownItem}>
            <Text style={styles.breakdownLabel}>Species Points</Text>
            <Text style={styles.breakdownValue}>25</Text>
          </View>
          <View style={styles.breakdownItem}>
            <Text style={styles.breakdownLabel}>Effort Points</Text>
            <Text style={styles.breakdownValue}>20</Text>
          </View>
        </View>
      </View>

      {/* Fun Fact (smaller now) */}
      <View style={styles.factContainer}>
        <Text style={styles.factText}>
          🤔 Common lizards can run on water for up to 30 minutes using their skin as a flotation device!
        </Text>
      </View>

      {/* Call to Action */}
      <Animated.View style={[styles.ctaContainer, ctaStyle]}>
        <TouchableOpacity 
          style={styles.ctaButton}
          onPress={() => navigation.navigate('Collection')}
        >
          <Text style={styles.ctaButtonText}>View in Collection</Text>
        </TouchableOpacity>
      </Animated.View>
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
    width: width * 0.6,
    height: height * 0.3,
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
    fontSize: 40,
    color: '#ffffff',
  },
  pointsSection: {
    alignItems: 'center',
    marginBottom: 30,
  },
  pointsLabel: {
    fontSize: 16,
    color: '#cccccc',
    marginBottom: 10,
  },
  pointsNumber: {
    fontSize: 64,
    fontWeight: 'bold',
    color: '#4CAF50',
    textShadowColor: '#000000',
    textShadowOffset: { width: 2, height: 2 },
    textShadowRadius: 4,
  },
  pointsBreakdown: {
    backgroundColor: '#1a1a2a',
    padding: 15,
    borderRadius: 10,
    marginTop: 15,
  },
  breakdownItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  breakdownLabel: {
    fontSize: 14,
    color: '#cccccc',
  },
  breakdownValue: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#ffffff',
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
    fontSize: 14,
    color: '#ffffff',
    textAlign: 'center',
    lineHeight: 20,
  },
  ctaContainer: {
    position: 'absolute',
    bottom: 50,
    width: width,
    alignItems: 'center',
  },
  ctaButton: {
    backgroundColor: '#4CAF50',
    paddingHorizontal: 30,
    paddingVertical: 15,
    borderRadius: 8,
  },
  ctaButtonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: 'bold',
  },
});
