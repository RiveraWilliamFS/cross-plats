import React, { useState } from 'react';
import {
  View,
  ScrollView,
  Text,
  StyleSheet,
  SafeAreaView,
  StatusBar,
  Platform,
  useWindowDimensions,
} from 'react-native';
import { ProblematicButton } from './components/ProblematicButton';
import { ProblematicNavigation } from './components/ProblematicNavigation';
import { ProblematicCard, CardData } from './components/ProblematicCard';

const navItems = [
  { id: 'home', label: 'Home', icon: '🏠' },
  { id: 'explore', label: 'Explore', icon: '🔍' },
  { id: 'favorites', label: 'Favorites', icon: '❤️' },
  { id: 'profile', label: 'Profile', icon: '👤' },
  { id: 'settings', label: 'Settings', icon: '⚙️' },
];

const cardData: CardData[] = [
  {
    id: '1',
    title: 'Mobile-First Design',
    subtitle: 'Best Practices',
    description:
      'This card was designed for mobile screens and might not adapt well to larger desktop displays.',
    action: 'Learn More',
  },
  {
    id: '2',
    title: 'Cross-Platform Challenge',
    subtitle: 'UX Considerations',
    description:
      'What works perfectly on mobile might feel cramped or awkward on web browsers.',
    action: 'Explore',
  },
  {
    id: '3',
    title: 'Touch vs Mouse',
    subtitle: 'Interaction Patterns',
    description:
      'Touch-optimized interfaces need different considerations when used with mouse and keyboard.',
    action: 'View Details',
  },
];

export default function App() {
  const [activeTab, setActiveTab] = useState('home');
  const [actionCount, setActionCount] = useState(0);

  // breakpoints for mobile / tablet / desktop
  const { width } = useWindowDimensions();
  const isTablet = width >= 600 && width < 1024;
  const isDesktop = width >= 1024;

  const handleCardAction = (id: string) => {
    setActionCount((prev) => prev + 1);
    console.log(`Card action: ${id}, Total actions: ${actionCount + 1}`);
  };

  const handleQuickAction = (action: string) => {
    setActionCount((prev) => prev + 1);
    console.log(`Quick action: ${action}`);
  };

  return (
    <SafeAreaView style={styles.root}>
      <StatusBar barStyle="dark-content" backgroundColor="#fff" />

      {/* HEADER */}
      <View style={[styles.header, isDesktop && styles.headerDesktop]}>
        <View>
          <Text style={styles.headerTitle}>My App</Text>
          <Text style={styles.headerSubtitle}>
            Current Tab: {activeTab} • Actions: {actionCount}
          </Text>
        </View>

        {/* On desktop, move navigation into the header like a top nav bar */}
        {isDesktop && (
          <View style={styles.desktopNavWrapper}>
            <ProblematicNavigation
              items={navItems}
              activeId={activeTab}
              onItemPress={setActiveTab}
            />
          </View>
        )}
      </View>

      {/* MAIN CONTENT AREA */}
      <View style={[styles.main, isDesktop && styles.mainDesktop]}>
        <ScrollView
          style={styles.content}
          contentContainerStyle={[
            styles.contentContainer,
            isTablet && styles.contentContainerTablet,
            isDesktop && styles.contentContainerDesktop,
          ]}
          showsVerticalScrollIndicator={Platform.OS !== 'web'}
        >
          <Text style={styles.sectionTitle}>
            Quick Actions {isTablet ? '(Tablet layout)' : isDesktop ? '(Desktop layout)' : '(Mobile layout)'}
          </Text>

          {/* buttons: stacked on mobile, row on tablet/desktop */}
          <View
            style={[
              styles.buttonGroup,
              (isTablet || isDesktop) && styles.buttonGroupRow,
            ]}
          >
            <ProblematicButton onPress={() => handleQuickAction('primary')}>
              Primary Action
            </ProblematicButton>

            <ProblematicButton
              variant="secondary"
              onPress={() => handleQuickAction('secondary')}
            >
              Secondary Action
            </ProblematicButton>

            <ProblematicButton
              variant="small"
              onPress={() => handleQuickAction('small')}
            >
              Small Button
            </ProblematicButton>
          </View>

          <Text style={styles.sectionTitle}>Content Cards</Text>

          {/* cards: single column on mobile, 2-column grid on tablet/desktop */}
          <View
            style={[
              styles.cardContainer,
              (isTablet || isDesktop) && styles.cardContainerGrid,
            ]}
          >
            {cardData.map((card) => (
              <View
                key={card.id}
                style={[
                  styles.cardWrapper,
                  (isTablet || isDesktop) && styles.cardWrapperGridItem,
                ]}
              >
                <ProblematicCard
                  data={card}
                  onActionPress={handleCardAction}
                />
              </View>
            ))}
          </View>

          <View style={styles.spacer} />
        </ScrollView>
      </View>

      {/* On mobile + tablet we keep the original bottom nav bar */}
      {!isDesktop && (
        <ProblematicNavigation
          items={navItems}
          activeId={activeTab}
          onItemPress={setActiveTab}
        />
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: '#fff',
  },
  header: {
    backgroundColor: '#f8f9fa',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#e9ecef',
  },
  headerDesktop: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 24,
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#1a1a1a',
  },
  headerSubtitle: {
    fontSize: 14,
    color: '#666',
    marginTop: 2,
  },

  desktopNavWrapper: {
    width: 420, 
  },
  main: {
    flex: 1,
  },
  mainDesktop: {
    backgroundColor: '#f3f4f6',
  },

  content: {
    flex: 1,
  },
  contentContainer: {
    padding: 16,
    paddingBottom: 100, 
  },
  contentContainerTablet: {
    paddingHorizontal: 24,
  },
  contentContainerDesktop: {
    paddingHorizontal: 32,
    paddingBottom: 32,
    alignItems: 'center',
  },

  sectionTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: '#1a1a1a',
    marginBottom: 16,
    marginTop: 8,
  },

  // BUTTONS
  buttonGroup: {
    gap: 12,
    marginBottom: 32,
  },
  buttonGroupRow: {
    flexDirection: 'row',
    justifyContent: 'flex-start',
    alignItems: 'center',
  },

  cardContainer: {
  },
  cardContainerGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 16,
  },
  cardWrapper: {
    marginBottom: 16,
  },
  cardWrapperGridItem: {
    flexBasis: '48%',
  },

  spacer: {
    height: 40,
  },
});
