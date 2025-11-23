import React, { useState } from "react";
import {
  SafeAreaView,
  View,
  ScrollView,
  Text,
  StyleSheet,
  Platform,
  StatusBar,
} from "react-native";
import { ProblematicButton } from "../../components/ProblematicButton";
import { ProblematicNavigation } from "../../components/ProblematicNavigation";
import { ProblematicCard, CardData } from "../../components/ProblematicCard";

const navItems = [
  { id: "home", label: "Home", icon: "🏠" },
  { id: "explore", label: "Explore", icon: "🔍" },
  { id: "favorites", label: "Favorites", icon: "❤️" },
  { id: "profile", label: "Profile", icon: "👤" },
  { id: "settings", label: "Settings", icon: "⚙️" },
];

const cardData: CardData[] = [
  {
    id: "1",
    title: "Tablet Layout",
    subtitle: "Two-Column Cards",
    description:
      "On tablet we start using the extra width and show cards in a grid-like layout.",
    action: "Open",
  },
  {
    id: "2",
    title: "More Space",
    subtitle: "Comfortable Reading",
    description:
      "Content has more breathing room and touch targets stay large enough for fingers.",
    action: "Read",
  },
  {
    id: "3",
    title: "Shared Design",
    subtitle: "Same Brand",
    description:
      "Colors and typography stay consistent with mobile and desktop versions.",
    action: "Details",
  },
];

export const TabletLayout: React.FC = () => {
  const [activeTab, setActiveTab] = useState("home");
  const [actionCount, setActionCount] = useState(0);

  const handleCardAction = (id: string) => {
    setActionCount((prev) => prev + 1);
    console.log("Tablet card action", id);
  };

  const handleQuickAction = (label: string) => {
    setActionCount((prev) => prev + 1);
    console.log("Tablet quick action", label);
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" />

      <View style={styles.header}>
        <Text style={styles.headerTitle}>My App</Text>
        <Text style={styles.headerSubtitle}>
          Tablet layout • Current Tab: {activeTab}
        </Text>
        <Text style={styles.actionCounter}>Actions: {actionCount}</Text>
      </View>

      <ScrollView
        style={styles.content}
        contentContainerStyle={styles.contentContainer}
        showsVerticalScrollIndicator={Platform.OS !== "web"}
      >
        <Text style={styles.sectionTitle}>Quick Actions (Tablet)</Text>

        <View style={styles.buttonRow}>
          <ProblematicButton onPress={() => handleQuickAction("primary")}>
            Primary
          </ProblematicButton>
          <ProblematicButton
            variant="secondary"
            onPress={() => handleQuickAction("secondary")}
          >
            Secondary
          </ProblematicButton>
          <ProblematicButton
            variant="small"
            onPress={() => handleQuickAction("small")}
          >
            Small
          </ProblematicButton>
        </View>

        <Text style={styles.sectionTitle}>Content Cards</Text>

        <View style={styles.cardGrid}>
          {cardData.map((card) => (
            <View key={card.id} style={styles.cardWrapper}>
              <ProblematicCard data={card} onActionPress={handleCardAction} />
            </View>
          ))}
        </View>

        <View style={styles.spacer} />
      </ScrollView>

      <ProblematicNavigation
        items={navItems}
        activeId={activeTab}
        onItemPress={setActiveTab}
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff" },
  header: {
    backgroundColor: "#f8f9fa",
    paddingHorizontal: 24,
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: "#e9ecef",
  },
  headerTitle: { fontSize: 26, fontWeight: "bold", color: "#1a1a1a" },
  headerSubtitle: { fontSize: 16, color: "#666", marginTop: 4 },
  actionCounter: { fontSize: 12, color: "#007AFF", marginTop: 2 },
  content: { flex: 1 },
  contentContainer: {
    paddingHorizontal: 24,
    paddingTop: 16,
    paddingBottom: 100,
  },
  sectionTitle: {
    fontSize: 22,
    fontWeight: "600",
    color: "#1a1a1a",
    marginBottom: 16,
    marginTop: 8,
  },
  buttonRow: {
    flexDirection: "row",
    gap: 12,
    marginBottom: 32,
  },
  cardGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 16,
  },
  cardWrapper: {
    flexBasis: "48%",
  },
  spacer: { height: 40 },
});
