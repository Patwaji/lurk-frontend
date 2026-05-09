import React, { useState, useRef, useEffect } from 'react';
import { StyleSheet, View, Text, TouchableOpacity, Alert } from 'react-native';

export default function CameraScreen({ navigation }) {
  const [hasPermission, setHasPermission] = useState(false);
  const [isRecording, setIsRecording] = useState(false);
  const cameraRef = useRef(null);

  useEffect(() => {
    // Check camera permissions
    checkCameraPermission();
  }, []);

  const checkCameraPermission = async () => {
    // For now, we'll assume permission is granted
    // In real implementation, you'd use:
    // const { status } = await Camera.requestCameraPermissionsAsync();
    setHasPermission(true);
  };

  const handleStartRecording = () => {
    if (!hasPermission) {
      Alert.alert('Permission Required', 'Camera permission is needed to record wildlife');
      return;
    }

    setIsRecording(true);
    
    // Simulate recording for 3 seconds
    setTimeout(() => {
      setIsRecording(false);
      // Navigate to scan animation screen
      navigation.navigate('ScanAnimation');
    }, 3000);
  };

  if (!hasPermission) {
    return (
      <View style={styles.container}>
        <Text style={styles.permissionText}>Camera permission required</Text>
        <TouchableOpacity 
          style={styles.permissionButton}
          onPress={checkCameraPermission}
        >
          <Text style={styles.buttonText}>Grant Permission</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      {/* Camera Preview Area */}
      <View style={styles.cameraPreview}>
        <Text style={styles.cameraPlaceholder}>📷</Text>
      </View>

      {/* Record Button - Minimal UI */}
      <View style={styles.recordButtonContainer}>
        <TouchableOpacity
          style={[
            styles.recordButton,
            isRecording && styles.recordButtonActive
          ]}
          onPress={handleStartRecording}
          disabled={isRecording}
        >
          <Text style={styles.recordButtonText}>
            {isRecording ? '⏸️' : '⏺️'}
          </Text>
        </TouchableOpacity>
      </View>

      {/* Recording Indicator */}
      {isRecording && (
        <View style={styles.recordingIndicator}>
          <Text style={styles.recordingText}>Recording...</Text>
        </View>
      )}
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
  cameraPreview: {
    width: '100%',
    height: '70%',
    backgroundColor: '#1a1a2a',
    borderRadius: 20,
    margin: 20,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: '#333333',
  },
  cameraPlaceholder: {
    fontSize: 80,
    color: '#666666',
  },
  recordButtonContainer: {
    position: 'absolute',
    bottom: 80,
    alignItems: 'center',
    width: '100%',
  },
  recordButton: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: '#ff4444',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 3,
    borderColor: '#ffffff',
  },
  recordButtonActive: {
    backgroundColor: '#ff0000',
  },
  recordButtonText: {
    fontSize: 30,
    color: '#ffffff',
  },
  recordingIndicator: {
    position: 'absolute',
    top: 100,
    backgroundColor: 'rgba(255, 0, 0, 0.8)',
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 20,
  },
  recordingText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  permissionText: {
    color: '#ffffff',
    fontSize: 18,
    textAlign: 'center',
    marginBottom: 20,
  },
  permissionButton: {
    backgroundColor: '#4CAF50',
    paddingHorizontal: 30,
    paddingVertical: 15,
    borderRadius: 8,
  },
  buttonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: 'bold',
  },
});
