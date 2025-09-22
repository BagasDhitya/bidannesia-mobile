import { LinearGradient } from "expo-linear-gradient";
import { useRouter } from "expo-router";
import React, { useEffect, useRef } from "react";
import { Animated, Dimensions, StyleSheet, Text } from "react-native";
import Svg, { Circle, G, Path } from "react-native-svg";

const { width } = Dimensions.get("window");

export default function SplashScreen() {
  const pulse = useRef(new Animated.Value(1)).current;
  const fade = useRef(new Animated.Value(0)).current;
  const slide = useRef(new Animated.Value(width)).current;
  const router = useRouter();

  useEffect(() => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(pulse, { toValue: 1.08, duration: 700, useNativeDriver: true }),
        Animated.timing(pulse, { toValue: 1.0, duration: 700, useNativeDriver: true }),
      ])
    ).start();

    Animated.sequence([
      Animated.timing(fade, { toValue: 1, duration: 1400, useNativeDriver: true }),
      Animated.timing(slide, { toValue: 0, duration: 900, useNativeDriver: true }),
    ]).start();

    const timer = setTimeout(() => {
      router.replace("/auth");
    }, 4500);

    return () => clearTimeout(timer);
  }, []);

  return (
    <LinearGradient
      colors={["#E6F0FF", "#B3D1FF", "#80B3FF"]}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      style={styles.container}
    >
      <Animated.View style={[styles.svgWrapper, { transform: [{ scale: pulse }] }]}>
        <Svg width={220} height={220} viewBox="0 0 200 200">
          <G>
            <Path
              d="M50 40 C40 40 30 60 30 80 C30 120 70 140 100 165 C130 140 170 120 170 80 C170 60 160 40 150 40 C130 40 110 60 100 75 C90 60 70 40 50 40 Z"
              fill="#3B82F6"
            />
            <Path
              d="M80 30 L120 30 C130 30 138 38 138 48 L138 78"
              stroke="#1E40AF"
              strokeWidth={6}
              strokeLinecap="round"
              fill="none"
            />
            <Circle cx="140" cy="95" r="12" fill="#2563EB" />
            <Path
              d="M48 110 L68 110 L80 92 L98 122 L118 70 L132 110 L152 110"
              stroke="#E0F2FE"
              strokeWidth={4}
              strokeLinecap="round"
              strokeLinejoin="round"
              fill="none"
              opacity={0.9}
            />
          </G>
        </Svg>
      </Animated.View>

      <Animated.View
        style={[
          styles.textContainer,
          { opacity: fade, transform: [{ translateX: slide }] },
        ]}
      >
        <Text style={styles.title}>Bidanessia</Text>
        <Text style={styles.subtitle}>Digital Medical Records for Midwives</Text>
        <Text style={styles.tagline}>
          Manage patient data easily, securely, and seamlessly.
        </Text>
      </Animated.View>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 24,
  },
  svgWrapper: {
    width: 220,
    height: 220,
    alignItems: "center",
    justifyContent: "center",
    shadowColor: "#1E3A8A",
    shadowOpacity: 0.15,
    shadowRadius: 20,
    elevation: 6,
    borderRadius: 120,
    backgroundColor: "transparent",
  },
  textContainer: {
    marginTop: 28,
    alignItems: "center",
  },
  title: {
    fontSize: 36,
    fontWeight: "800",
    color: "#1E3A8A",
    letterSpacing: 0.6,
  },
  subtitle: {
    fontSize: 16,
    fontWeight: "600",
    color: "#1D4ED8",
    marginTop: 8,
    textAlign: "center",
  },
  tagline: {
    fontSize: 13,
    color: "#3B82F6",
    marginTop: 6,
    textAlign: "center",
    lineHeight: 18,
  },
});
