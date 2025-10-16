import React from "react";
import { Dimensions, StyleSheet, Text, View } from "react-native";

const { width, height } = Dimensions.get("window");

const GetStartedScreen = () => {
  return (
    <View className="" style={styles.container}>
      {/* Decorative Stars */}
      <View style={[styles.star, styles.starTopLeft]}>
        <Text style={styles.starText}>⭐</Text>
      </View>
      <View style={[styles.star, styles.starTopRight]}>
        <Text style={styles.starTextSmall}>⭐</Text>
      </View>
      <View style={[styles.star, styles.starBottomLeft]}>
        <Text style={styles.starText}>⭐</Text>
      </View>
      <View style={[styles.star, styles.starBottomRight]}>
        <Text style={styles.starTextSmall}>⭐</Text>
      </View>

      {/* Crescent Moon */}
      <View style={styles.moonContainer}>
        <Text style={styles.moon}>☪️</Text>
      </View>

      {/* Center Icon */}
      <View style={styles.iconContainer}>
        <View style={styles.iconCircle}>
          <View style={styles.icon}>
            <View style={styles.bookIcon}>
              <View style={styles.bookPage}>
                <View style={styles.bookLine} />
                <View style={styles.bookLine} />
                <View style={styles.bookLine} />
              </View>
              <View style={[styles.bookPage, styles.bookPageRight]} />
            </View>
          </View>
        </View>
      </View>

      {/* Title */}
      <Text style={styles.title}>Makkah Masjid</Text>

      {/* Underline */}
      <View style={styles.underline} />

      {/* Arabic Text */}
      <Text style={styles.arabicText}>
        بِسْمِ اللهِ الرَّحْمٰنِ الرَّحِيْمِ
      </Text>

      {/* Subtitle */}
      <Text style={styles.subtitle}>Your Islamic Companion</Text>

      {/* Dots Indicator */}
      <View style={styles.dotsContainer}>
        <View style={[styles.dot, styles.dotActive]} />
        <View style={styles.dot} />
        <View style={styles.dot} />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#22c55e",
    alignItems: "center",
    justifyContent: "center",
    position: "relative",
  },
  star: {
    position: "absolute",
  },
  starTopLeft: {
    top: 80,
    left: 60,
  },
  starTopRight: {
    top: 150,
    right: 40,
  },
  starBottomLeft: {
    bottom: 250,
    left: 100,
  },
  starBottomRight: {
    bottom: 180,
    right: 50,
  },
  starText: {
    fontSize: 32,
    color: "#fbbf24",
  },
  starTextSmall: {
    fontSize: 24,
    color: "#fbbf24",
  },
  moonContainer: {
    position: "absolute",
    top: 70,
    right: 50,
  },
  moon: {
    fontSize: 48,
    color: "#86efac",
  },
  iconContainer: {
    marginBottom: 40,
  },
  iconCircle: {
    width: 180,
    height: 180,
    borderRadius: 90,
    backgroundColor: "rgba(134, 239, 172, 0.3)",
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 2,
    borderColor: "rgba(134, 239, 172, 0.5)",
  },
  icon: {
    width: 100,
    height: 100,
    alignItems: "center",
    justifyContent: "center",
  },
  bookIcon: {
    flexDirection: "row",
    alignItems: "center",
  },
  bookPage: {
    width: 35,
    height: 50,
    backgroundColor: "white",
    borderRadius: 4,
    padding: 8,
    justifyContent: "space-evenly",
  },
  bookPageRight: {
    marginLeft: 4,
    padding: 8,
  },
  bookLine: {
    width: "100%",
    height: 3,
    backgroundColor: "#22c55e",
    borderRadius: 1.5,
  },
  title: {
    fontSize: 42,
    fontWeight: "bold",
    color: "white",
    marginBottom: 8,
    letterSpacing: 0.5,
  },
  underline: {
    width: 140,
    height: 4,
    backgroundColor: "#fbbf24",
    borderRadius: 2,
    marginBottom: 20,
  },
  arabicText: {
    fontSize: 20,
    color: "white",
    marginBottom: 16,
    fontWeight: "500",
  },
  subtitle: {
    fontSize: 20,
    color: "white",
    marginBottom: 40,
    opacity: 0.95,
  },
  dotsContainer: {
    flexDirection: "row",
    gap: 12,
  },
  dot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: "rgba(255, 255, 255, 0.4)",
  },
  dotActive: {
    backgroundColor: "#fbbf24",
  },
});

export default GetStartedScreen;