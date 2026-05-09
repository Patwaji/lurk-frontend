import React, { useState, useEffect } from 'react';
import { StyleSheet, View, Text, Animated, Dimensions } from 'react-native';

const { width, height } = Dimensions.get('window');

export default function ScanAnimationScreen({ navigation }) {
  const [scanProgress, setScanProgress] = useState(0);
  const [showSpecies, setShowSpecies] = useState(false);
  
  // Animation values
  const scanLineAnim = new Animated.Value(0);
  const pulseAnim = new Animated.Value(1);
  const fadeAnim = new Animated.Value(0);

  useEffect(() => {
    // Start scanning animation
    const scanInterval = setInterval(() => {
      setScanProgress(prev => {
        if (prev >= 100) {
          clearInterval(scanInterval);
          // Show species name after scanning
          setShowSpecies(true);
          return 100;
        }
        return prev + 2;
      });
    }, 50);

    // Animate scan lines
    Animated.loop(
      Animated.sequence([
        Animated.timing(scanLineAnim, {
          toValue: 1,
          duration: 1000,
          useNativeDriver: false,
        }),
        Animated.timing(scanLineAnim, {
          toValue: 0,
          duration: 1000,
          useNativeDriver: false,
        })
      ])
    ).start();

    // Pulse effect
    Animated.loop(
      Animated.sequence([
        Animated.timing(pulseAnim, {
          toValue: 0.3,
          duration: 800,
          useNativeDriver: false,
        }),
        Animated.timing(pulseAnim, {
          toValue: 1,
          duration: 800,
          useNativeDriver: false,
        })
      ])
    ).start();

    return () => clearInterval(scanInterval);
  }, []);

  useEffect(() => {
    if (showSpecies) {
      // Fade in species name
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 500,
        useNativeDriver: false,
      }).start();

      // Navigate to reveal screen after 2 seconds
      const timer = setTimeout(() => {
        navigation.navigate('Reveal');
      },2000);

      return () => clearTimeout(timer);
    }
  }, [showSpecies]);

  const scanLineStyle = {
    height: 2,
    backgroundColor: '#00ff00',
    opacity: scanLineAnim,
    transform: [
      {
        translateY: scanLineAnim.interpolate({
          inputRange: [0, 1],
          outputRange: [0, height * 0.8],
        }),
      },
    ],
  };

  const pulseStyle = {
    opacity: pulseAnim,
    transform: [
      {
        scale: pulseAnim.interpolate({
          inputRange: [0.3, 1],
          outputRange: [0.95, 1],
        }),
      },
    ],
  };

  const fadeStyle = {
    opacity: fadeAnim,
  };

  return (
    <View style={styles.container}>
      {/* Scanning Background */}
      <View style={styles.scanningArea}>
        <Animated.View style={[styles.scanningBox, pulseStyle]}>
          {/* Scan Lines */}
          <Animated.View style={[styles.scanLine, scanLineStyle]} />
          <Animated.View 
            style={[
              styles.scanLine, 
              scanLineStyle,
              { transform: [{ rotate: '90deg' }] }
            ]} 
          />
          
          {/* Scanning Text */}
          <Text style={styles.scanningText}>Identifying Lurk...</Text>
          
          {/* Species Name (appears at the end) */}
          {showSpecies && (
            <Animated.View style={[styles.speciesContainer, fadeStyle]}>
              <Text style={styles.speciesName}>🦎 Common Lizard</Text>
              <Text style={styles.scientificName}>Lacerta agilis</Text>
            </Animated.View>
          )}
        </Animated.View>
      </View>

      {/* Progress Bar */}
      <View style={styles.progressContainer}>
        <View style={styles.progressBar}>
          <View 
            style={[styles.progressFill, { width: `${scanProgress}%` }]}
          />
        </View>
        <Text style={styles.progressText}>{scanProgress}%</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000000',
    alignItems: 'center',
    justifyContent: 'center',
  },
  scanningArea: {
    width: width * 0.9,
    height: height * 0.6,
    alignItems: 'center',
    justifyContent: 'center',
  },
  scanningBox: {
    width: 200,
    height: 200,
    borderWidth: 3,
    borderColor: '#00ff00',
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  scanLine: {
    width: '100%',
    position: 'absolute',
  },
  scanningText: {
    color: '#00ff00',
    fontSize: 16,
    fontWeight: 'bold',
    marginTop: 20,
    textAlign: 'center',
  },
  speciesContainer: {
    alignItems: 'center',
    marginTop: 30,
  },
  speciesName: {
    color: '#ffffff',
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 5,
  },
  scientificName: {
    color: '#cccccc',
    fontSize: 16,
    fontStyle: 'italic',
  },
  progressContainer: {
    position: 'absolute',
    bottom: 50,
    width: width * 0.8,
    alignItems: 'center',
  },
  progressBar: {
    width: '100%',
    height: 6,
    backgroundColor: '#333333',
    borderRadius: 3,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    backgroundColor: '#00ff00',
    borderRadius: 3,
  },
  progressText: {
    color: '#ffffff',
    fontSize: 14,
    marginTop: 8,
  },
});
