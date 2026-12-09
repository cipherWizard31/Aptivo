import { MaterialIcons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { SpringPressable } from '@/components/spring-pressable';
import { useStitchColors } from '@/theme/colors';
import { radii, spacing } from '@/theme/tokens';

export default function SessionSummaryScreen() {
  const c = useStitchColors();
  const insets = useSafeAreaInsets();
  const router = useRouter();

  return (
    <View style={[styles.container, { backgroundColor: c.surface }]}>
      <ScrollView
        contentContainerStyle={[
          styles.content,
          { paddingTop: spacing.gutterLg, paddingBottom: insets.bottom + 100 },
        ]}
        showsVerticalScrollIndicator={false}
      >
        {/* Celebration Header */}
        <View style={styles.heroCenter}>
          <View style={[styles.trophyCircle, { backgroundColor: c.surfaceVariant }]}>
            <MaterialIcons name="emoji-events" size={36} color={c.primary} />
          </View>
          <Text style={[styles.titleDisplay, { color: c.onSurface }]}>Session Complete!</Text>
          <Text style={[styles.bodyMd, { color: c.onSurfaceVariant, textAlign: 'center' }]}>
            Great focus on Quadratic Equations. You earned +45 XP toward Level 7.
          </Text>
        </View>

        {/* Stats Row */}
        <View style={styles.statsRow}>
          <View
            style={[
              styles.statCard,
              { backgroundColor: c.surfaceContainerLowest, borderColor: c.outlineVariant },
            ]}
          >
            <Text style={[styles.monoLg, { color: c.primary }]}>8 / 10</Text>
            <Text style={[styles.labelMd, { color: c.onSurfaceVariant }]}>Correct</Text>
          </View>
          <View
            style={[
              styles.statCard,
              { backgroundColor: c.surfaceContainerLowest, borderColor: c.outlineVariant },
            ]}
          >
            <Text style={[styles.monoLg, { color: c.onSurface }]}>80%</Text>
            <Text style={[styles.labelMd, { color: c.onSurfaceVariant }]}>Accuracy</Text>
          </View>
          <View
            style={[
              styles.statCard,
              { backgroundColor: c.surfaceContainerLowest, borderColor: c.outlineVariant },
            ]}
          >
            <Text style={[styles.monoLg, { color: c.secondary }]}>+45 XP</Text>
            <Text style={[styles.labelMd, { color: c.onSurfaceVariant }]}>Earned</Text>
          </View>
        </View>

        {/* Topic Breakdown */}
        <View
          style={[
            styles.card,
            { backgroundColor: c.surfaceContainerLowest, borderColor: c.outlineVariant },
          ]}
        >
          <Text style={[styles.titleMd, { color: c.onSurface }]}>Domain Breakdown</Text>
          <View style={styles.breakdownRow}>
            <Text style={[styles.bodyMd, { color: c.onSurface }]}>Factoring Quadratics</Text>
            <Text style={[styles.monoSm, { color: c.primary }]}>5/5 (100%)</Text>
          </View>
          <View style={[styles.divider, { backgroundColor: c.outlineVariant }]} />
          <View style={styles.breakdownRow}>
            <Text style={[styles.bodyMd, { color: c.onSurface }]}>Vertex Form & Roots</Text>
            <Text style={[styles.monoSm, { color: c.secondary }]}>3/5 (60%)</Text>
          </View>
        </View>
      </ScrollView>

      <View
        style={[
          styles.bottomBar,
          {
            backgroundColor: c.surfaceContainerLowest,
            borderTopColor: c.outlineVariant,
            paddingBottom: Math.max(insets.bottom, 16),
          },
        ]}
      >
        <SpringPressable
          onPress={() => router.replace('/(tabs)')}
          style={[styles.primaryBtn, { backgroundColor: c.primary }]}
        >
          <Text style={[styles.labelLg, { color: c.onPrimary }]}>Back to Home</Text>
        </SpringPressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  content: { paddingHorizontal: spacing.gutterMd, gap: spacing.gutterLg },
  heroCenter: { alignItems: 'center', gap: 10, paddingVertical: 12 },
  trophyCircle: { width: 72, height: 72, borderRadius: 36, alignItems: 'center', justifyContent: 'center' },
  titleDisplay: { fontSize: 28, fontWeight: '700', letterSpacing: -0.3 },
  bodyMd: { fontSize: 15, fontWeight: '400', lineHeight: 22 },
  statsRow: { flexDirection: 'row', gap: 8 },
  statCard: {
    flex: 1,
    borderRadius: radii.lg,
    borderWidth: 1,
    padding: spacing.gutterMd,
    alignItems: 'center',
    gap: 4,
  },
  monoLg: { fontSize: 20, fontWeight: '700', fontVariant: ['tabular-nums'] },
  monoSm: { fontSize: 13, fontWeight: '600', fontVariant: ['tabular-nums'] },
  labelMd: { fontSize: 13, fontWeight: '600' },
  labelLg: { fontSize: 15, fontWeight: '600' },
  titleMd: { fontSize: 17, fontWeight: '600' },
  card: {
    borderRadius: radii.lg,
    borderWidth: 1,
    padding: spacing.gutterMd,
    gap: 12,
  },
  breakdownRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  divider: { height: 1, width: '100%' },
  bottomBar: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    borderTopWidth: 1,
    paddingHorizontal: spacing.gutterMd,
    paddingTop: 12,
  },
  primaryBtn: { minHeight: 48, borderRadius: radii.md, alignItems: 'center', justifyContent: 'center' },
});

