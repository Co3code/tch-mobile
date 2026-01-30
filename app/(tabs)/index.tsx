import React from "react";
import { Linking, ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";

export default function HomeScreen() {
  const handlePress = () => {
    // Replace with your actual Vercel link
    Linking.openURL("https://portfolio-website-sable-delta-36.vercel.app/");
  };

  return (
    <View style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.card}>
          {/* We use a View to hold the different text pieces instead of nesting them */}
          <View style={styles.titleRow}>
            <Text style={styles.title}>Hi, I&apos;m </Text>
            <Text style={[styles.title, styles.purpleText]}>TchLian</Text>
          </View>

          <Text style={styles.subtitle}>Mobile & Web Developer</Text>

          <View style={styles.line} />

          <Text style={styles.description}>
            Welcome to my official mobile app! I build clean UIs and powerful web applications. This app was built with
            Expo and linked to my React portfolio.
          </Text>

          <TouchableOpacity style={styles.button} onPress={handlePress}>
            <Text style={styles.buttonText}>Visit My Website</Text>
          </TouchableOpacity>
        </View>

        <Text style={styles.footerText}>Built with ❤️ by TchLian</Text>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#050816",
  },
  scrollContent: {
    flexGrow: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 50,
  },
  card: {
    backgroundColor: "#1d1836",
    padding: 30,
    borderRadius: 20,
    width: "90%",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#915EFF",
  },
  titleRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "center",
  },
  title: {
    color: "#fff",
    fontSize: 32,
    fontWeight: "bold",
    textAlign: "center",
  },
  purpleText: {
    color: "#915EFF",
  },
  subtitle: {
    color: "#aaa6c3",
    fontSize: 18,
    marginTop: 10,
  },
  line: {
    height: 2,
    backgroundColor: "#915EFF",
    width: "40%",
    marginVertical: 25,
  },
  description: {
    color: "#fff",
    textAlign: "center",
    lineHeight: 24,
    fontSize: 16,
    marginBottom: 30,
  },
  button: {
    backgroundColor: "#915EFF",
    paddingVertical: 15,
    paddingHorizontal: 30,
    borderRadius: 12,
  },
  buttonText: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 16,
  },
  footerText: {
    color: "#444",
    marginTop: 20,
    fontSize: 12,
  },
});
