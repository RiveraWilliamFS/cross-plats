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
    title: "Mobile-First Design",
    subtitle: "Best Practices",
    description:
      "This version is tuned for a phone: stacked content and big touch targets.",
    action: "Learn More",
  },
  {
    id: "2",
    title: "Cross-Platform Challenge",
    subtitle: "UX Considerations",
    description:
      "Here the layout is still single-column and feels like a classic mobile app.",
    action: "Explore",
  },
];

export const MobileLayout: React.FC = () => {
  const [activeTab, setActiveTab] = useState("home");
  const [actionCount, setActionCount] = useState(0);

  const handleCardAction = (id: string) => {
    setActionCount((prev) => prev + 1);
    console.log("Mobile card action", id);
  };

  const handleQuickAction = (label: string) => {
    setActionCount((prev) => prev + 1);
    console.log("Mobile quick action", label);
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" />

      <View style={styles.header}>
        <Text style={styles.headerTitle}>My App</Text>
        <Text style={styles.headerSubtitle}>Current Tab: {activeTab}</Text>
        <Text style={styles.actionCounter}>Actions: {actionCount}</Text>
      </View>

      <ScrollView
        style={styles.content}
        contentContainerStyle={styles.contentContainer}
        showsVerticalScrollIndicator={Platform.OS !== "web"}
      >
        <Text style={styles.sectionTitle}>Quick Actions (Mobile)</Text>

        <View style={styles.buttonGroup}>
          <ProblematicButton onPress={() => handleQuickAction("primary")}>
            Primary Action
          </ProblematicButton>
          <ProblematicButton
            variant="secondary"
            onPress={() => handleQuickAction("secondary")}
          >
            Secondary Action
          </ProblematicButton>
          <ProblematicButton
            variant="small"
            onPress={() => handleQuickAction("small")}
          >
            Small Button
          </ProblematicButton>
        </View>

        <Text style={styles.sectionTitle}>Content Cards</Text>

        {cardData.map((card) => (
          <ProblematicCard
            key={card.id}
            data={card}
            onActionPress={handleCardAction}
          />
        ))}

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
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: "#e9ecef",
  },
  headerTitle: { fontSize: 24, fontWeight: "bold", color: "#1a1a1a" },
  headerSubtitle: { fontSize: 14, color: "#666", marginTop: 2 },
  actionCounter: { fontSize: 12, color: "#007AFF", marginTop: 2 },
  content: { flex: 1 },
  contentContainer: {
    padding: 16,
    paddingBottom: 100,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: "600",
    color: "#1a1a1a",
    marginBottom: 16,
    marginTop: 8,
  },
  buttonGroup: {
    gap: 12,
    marginBottom: 32,
  },
  spacer: { height: 40 },
});
