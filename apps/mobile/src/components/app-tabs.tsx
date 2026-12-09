import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import { Tabs, useRouter } from 'expo-router';
import { SymbolView } from 'expo-symbols';
import { Pressable, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { useStitchColors } from '@/theme/colors';
import { radii, spacing } from '@/theme/tokens';

const TAB_ITEMS = [
  { name: 'index', label: 'Home', sf: 'house.fill', md: 'home' },
  { name: 'practice', label: 'Learn', sf: 'book.fill', md: 'menu-book' },
  { name: 'vocab', label: 'Vocabulary', sf: 'rectangle.stack.fill', md: 'style' },
  { name: 'progress', label: 'Profile', sf: 'person.fill', md: 'person' },
] as const;

export default function AppTabs() {
  const c = useStitchColors();
  const insets = useSafeAreaInsets();
  const router = useRouter();

  return (
    <Tabs
      screenOptions={{ headerShown: false }}
      tabBar={({ state }) => (
        <View
          pointerEvents="box-none"
          style={{
            position: 'absolute',
            left: spacing.gutterMd,
            right: spacing.gutterMd,
            bottom: Math.max(insets.bottom, spacing.gutterMd),
          }}>
          <View
            style={{
              flexDirection: 'row',
              borderRadius: radii.full,
              backgroundColor: c.surfaceContainerLowest,
              borderWidth: 1,
              borderColor: c.outlineVariant,
              padding: spacing.gutterXs,
              gap: spacing.gutterXs,
              boxShadow: '0 1px 2px rgba(0, 0, 0, 0.05)',
            }}>
            {TAB_ITEMS.map((item, idx) => {
              const focused = state.index === idx;
              return (
                <Pressable
                  key={item.name}
                  onPress={() => router.navigate(item.name === 'index' ? '/' : `/${item.name}`)}
                  style={({ pressed }) => ({
                    flex: 1,
                    minHeight: 48,
                    borderRadius: radii.full,
                    backgroundColor: focused ? c.surfaceVariant : 'transparent',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: 2,
                    opacity: pressed ? 0.8 : 1,
                  })}>
                  <SymbolView
                    name={item.sf}
                    tintColor={focused ? c.primary : c.onSurfaceVariant}
                    size={20}
                    fallback={
                      <MaterialIcons
                        name={item.md}
                        size={20}
                        color={focused ? c.primary : c.onSurfaceVariant}
                      />
                    }
                  />
                  <Text
                    style={{
                      fontSize: 11,
                      fontWeight: '600',
                      color: focused ? c.primary : c.onSurfaceVariant,
                    }}>
                    {item.label}
                  </Text>
                </Pressable>
              );
            })}
          </View>
        </View>
      )}>
      <Tabs.Screen name="index" />
      <Tabs.Screen name="practice" />
      <Tabs.Screen name="vocab" />
      <Tabs.Screen name="progress" />
    </Tabs>
  );
}
