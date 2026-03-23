import React from 'react';
import { View, StyleSheet, Dimensions } from 'react-native';
import Svg, { Path, Circle } from 'react-native-svg';

const { width, height } = Dimensions.get('window');

export function BackgroundShapes() {
  return (
    <View style={styles.container}>
      {/* Gradient background replacement (solid/simple gradient) */}
      <View style={styles.gradient} />
      
      {/* Sail shape - top right */}
      <View style={styles.topRightSail}>
        <Svg
          width={320}
          height={320}
          viewBox="0 0 200 200"
          fill="none"
        >
          <Path
            d="M100 20 C140 60 160 120 100 180 C80 140 80 80 100 20"
            fill="#056000"
            opacity={0.08}
          />
        </Svg>
      </View>
      
      {/* Wave shape - bottom left */}
      <View style={styles.bottomLeftWave}>
        <Svg
          width={384}
          height={192}
          viewBox="0 0 400 200"
          fill="none"
        >
          <Path
            d="M0 100 Q100 50 200 100 T400 100 L400 200 L0 200 Z"
            fill="#54C588"
            opacity={0.06}
          />
        </Svg>
      </View>
      
      {/* Small sail accent - bottom right */}
      <View style={styles.bottomRightSail}>
        <Svg
          width={96}
          height={96}
          viewBox="0 0 100 100"
          fill="none"
        >
          <Path
            d="M50 10 C70 30 80 60 50 90 C40 70 40 40 50 10"
            fill="#0A6600"
            opacity={0.05}
          />
        </Svg>
      </View>
      
      {/* Navigation line accent - top left */}
      <View style={styles.topLeftLine}>
        <Svg
          width={64}
          height={128}
          viewBox="0 0 50 100"
          fill="none"
        >
          <Path
            d="M25 0 L25 100"
            stroke="#056000"
            strokeWidth="2"
            strokeDasharray="8 4"
            opacity={0.04}
          />
          <Circle cx="25" cy="100" r="5" fill="#056000" opacity={0.04} />
        </Svg>
      </View>
      
      {/* Wave curve - middle right */}
      <View style={styles.middleRightWave}>
        <Svg
          width={160}
          height={160}
          viewBox="0 0 150 150"
          fill="none"
        >
          <Path
            d="M0 75 Q37.5 25 75 75 T150 75"
            stroke="#54C588"
            strokeWidth="3"
            fill="none"
            opacity={0.04}
          />
        </Svg>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    ...StyleSheet.absoluteFillObject,
    overflow: 'hidden',
    backgroundColor: '#F4FBF7', // Base background color
  },
  gradient: {
    ...StyleSheet.absoluteFillObject,
    // In a real app, we'd use expo-linear-gradient here
    backgroundColor: '#F4FBF7',
  },
  topRightSail: {
    position: 'absolute',
    top: -80,
    right: -80,
  },
  bottomLeftWave: {
    position: 'absolute',
    bottom: -40,
    left: -80,
  },
  bottomRightSail: {
    position: 'absolute',
    bottom: 160,
    right: 40,
  },
  topLeftLine: {
    position: 'absolute',
    top: height * 0.25,
    left: 20,
  },
  middleRightWave: {
    position: 'absolute',
    top: height * 0.5,
    right: -40,
    transform: [{ translateY: -80 }],
  },
});
