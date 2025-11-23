import React, { useState } from "react";
import {
  SafeAreaView,
  View,
  ScrollView,
  Text,
  StyleSheet,
  Platform,
  StatusBar,
  Pressable,
} from "react-native";
import { ProblematicButton } from "../../components/ProblematicButton";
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
    title: "Desktop View",
    subtitle: "Sidebar Navigation",
    description:
      "On desktop we move navigation to the left and use a wider multi-column layout.",
    action: "Open Details",
  },
  {
    id: "2",
    title: "Hover & Keyboard",
    subtitle: "Web Patterns",
    description:
      "We lean on hover, focus, and mouse interactions so it feels like a real web app.",
    action: "See More",
  },
  {
    id: "3",
    title: "Shared Brand",
    subtitle: "Consistent Look",
    description:
      "Same brand colors and typography as mobile and tablet, just tuned for large screens.",
    action: "Compare",
  },
  {
    id: "4",
    title: "Extra Space",
    subtitle: "Productivity",
    description:
      "Extra room lets us show more information without feeling cramped.",
    action: "Use It",
  },
];

export const DesktopLayout: React.FC = () => {
  const [activeTab, setActiveTab] = useState("home");
  const [actionCount, setActionCount] = useState(0);

  const handleCardAction = (id: string) => {
    setActionCount((prev) => prev + 1);
    console.log("Desktop card action", id);
  };

  const handleQuickAction = (label: string) => {
    setActionCount((prev) => prev + 1);
    console.log("Desktop quick action", label);
  };

  return (
    <SafeAreaView style={styles.root}>
      <StatusBar barStyle="dark-content" />

      <View style={styles.sidebar}>
        <Text style={styles.appTitle}>My App</Text>
        <Text style={styles.sidebarSubtitle}>Desktop Variant</Text>

        {navItems.map((item) => (
          <Pressable
            key={item.id}
            style={({ hovered }) => [
              styles.navItem,
              activeTab === item.id && styles.navItemActive,
              hovered && styles.navItemHover,
            ]}
            onPress={() => setActiveTab(item.id)}
          >
            <Text style={styles.navIcon}>{item.icon}</Text>
            <Text
              style={[
                styles.navLabel,
                activeTab === item.id && styles.navLabelActive,
              ]}
            >
              {item.label}
            </Text>
          </Pressable>
        ))}

        <Text style={styles.sidebarFooter}>Actions: {actionCount}</Text>
      </View>

      <View style={styles.main}>
        <View style={styles.topBar}>
          <Text style={styles.topTitle}>Dashboard</Text>
          <View style={styles.topActions}>
            <ProblematicButton onPress={() => handleQuickAction("primary")}>
              Main Action
            </ProblematicButton>
            <ProblematicButton
              variant="secondary"
              onPress={() => handleQuickAction("secondary")}
            >
              Secondary
            </ProblematicButton>
          </View>
        </View>

        <ScrollView
          style={styles.content}
          contentContainerStyle={styles.contentContainer}
          showsVerticalScrollIndicator={Platform.OS !== "web"}
        >
          <Text style={styles.sectionTitle}>
            Content Cards (Desktop Grid Layout)
          </Text>

          <View style={styles.cardGrid}>
            {cardData.map((card) => (
              <View key={card.id} style={styles.cardWrapper}>
                <ProblematicCard
                  data={card}
                  onActionPress={handleCardAction}
                />
              </View>
            ))}
          </View>
        </ScrollView>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  root: {
    flex: 1,
    flexDirection: "row",
    backgroundColor: "#f3f4f6",
  },
  sidebar: {
    width: 260,
    backgroundColor: "#111827",
    paddingTop: 24,
    paddingHorizontal: 16,
  },
  appTitle: {
    color: "white",
    fontSize: 22,
    fontWeight: "700",
    marginBottom: 4,
  },
  sidebarSubtitle: {
    color: "#9ca3af",
    fontSize: 14,
    marginBottom: 24,
  },
  navItem: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 10,
    paddingHorizontal: 8,
    borderRadius: 8,
    marginBottom: 4,
  },
  navItemActive: {
    backgroundColor: "#1f2937",
  },
  navItemHover: {
    backgroundColor: "#374151",
  },
  navIcon: {
    color: "#9ca3af",
    fontSize: 18,
    marginRight: 8,
  },
  navLabel: {
    color: "#d1d5db",
    fontSize: 14,
    fontWeight: "500",
  },
  navLabelActive: {
    color: "#60a5fa",
  },
  sidebarFooter: {
    color: "#9ca3af",
    fontSize: 12,
    marginTop: 24,
  },
  main: {
    flex: 1,
  },
  topBar: {
    backgroundColor: "#ffffff",
    paddingHorizontal: 24,
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: "#e5e7eb",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  topTitle: {
    fontSize: 24,
    fontWeight: "700",
    color: "#111827",
  },
  topActions: {
    flexDirection: "row",
    gap: 12,
  },
  content: { flex: 1 },
  contentContainer: {
    paddingHorizontal: 24,
    paddingVertical: 16,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: "600",
    color: "#111827",
    marginBottom: 16,
  },
  cardGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 16,
  },
  cardWrapper: {
    flexBasis: "48%",
  },
});
