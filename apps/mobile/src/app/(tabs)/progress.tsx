import { MaterialIcons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React from 'react';
import { Appearance, ScrollView, StyleSheet, Text, useColorScheme, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { SpringPressable } from '@/components/spring-pressable';
import { useStitchColors } from '@/theme/colors';
import { radii, spacing } from '@/theme/tokens';

export default function ProfileProgressScreen() {
  const c = useStitchColors();
  const scheme = useColorScheme();
  const insets = useSafeAreaInsets();
  const router = useRouter();

  const toggleTheme = () => {
    Appearance.setColorScheme(scheme === 'dark' ? 'light' : 'dark');
  };

  return (
    <ScrollView
      style={[styles.container, { backgroundColor: c.surface }]}
      contentContainerStyle={[
        styles.content,
        { paddingTop: insets.top + spacing.gutterMd, paddingBottom: 112 },
      ]}
      showsVerticalScrollIndicator={false}
    >
      {/* Student Identity Header */}
      <View style={styles.header}>
        <View style={styles.rowGapMd}>
          <View style={[styles.avatar, { backgroundColor: c.primary }]}>
            <Text style={[styles.avatarText, { color: c.onPrimary }]}>AT</Text>
          </View>
          <View style={styles.flex1}>
            <Text style={[styles.nameText, { color: c.onSurface }]}>Abebe Tadesse</Text>
            <Text style={[styles.bodyMd, { color: c.onSurfaceVariant }]}>
              Addis Ababa · March SAT Candidate
            </Text>
          </View>
        </View>
        <SpringPressable
          onPress={toggleTheme}
          accessibilityLabel="Toggle dark theme"
          style={[
            styles.themeBtn,
            { backgroundColor: c.surfaceContainerLow, borderColor: c.outlineVariant },
          ]}
        >
          <MaterialIcons
            name={scheme === 'dark' ? 'light-mode' : 'dark-mode'}
            size={20}
            color={c.onSurface}
          />
        </SpringPressable>
      </View>

      {/* Key Statistics Grid */}
      <View style={styles.statsGrid}>
        <View
          style={[
            styles.statCard,
            { backgroundColor: c.surfaceContainerLowest, borderColor: c.outlineVariant },
          ]}
        >
          <Text style={[styles.monoLg, { color: c.onSurface }]}>412</Text>
          <Text style={[styles.labelMd, { color: c.onSurfaceVariant }]}>Questions</Text>
        </View>
        <View
          style={[
            styles.statCard,
            { backgroundColor: c.surfaceContainerLowest, borderColor: c.outlineVariant },
          ]}
        >
          <Text style={[styles.monoLg, { color: c.primary }]}>74%</Text>
          <Text style={[styles.labelMd, { color: c.onSurfaceVariant }]}>Accuracy</Text>
        </View>
        <View
          style={[
            styles.statCard,
            { backgroundColor: c.surfaceContainerLowest, borderColor: c.outlineVariant },
          ]}
        >
          <Text style={[styles.monoLg, { color: c.secondary }]}>14d</Text>
          <Text style={[styles.labelMd, { color: c.onSurfaceVariant }]}>Best Streak</Text>
        </View>
      </View>

      {/* Achievements Collection */}
      <View style={styles.sectionGap}>
        <View style={styles.rowBetween}>
          <Text style={[styles.titleMd, { color: c.onSurface }]}>Achievements</Text>
          <Text style={[styles.labelMd, { color: c.onSurfaceVariant }]}>3 of 12 unlocked</Text>
        </View>
        <View style={styles.statsGrid}>
          <View
            style={[
              styles.achieveCard,
              { backgroundColor: c.surfaceContainerLowest, borderColor: c.outlineVariant },
            ]}
          >
            <View style={[styles.achieveIcon, { backgroundColor: c.surfaceVariant }]}>
              <MaterialIcons name="local-fire-department" size={20} color={c.primary} />
            </View>
            <Text style={[styles.labelMd, { color: c.onSurface, textAlign: 'center' }]}>
              14-Day Habit
            </Text>
          </View>
          <View
            style={[
              styles.achieveCard,
              { backgroundColor: c.surfaceContainerLowest, borderColor: c.outlineVariant },
            ]}
          >
            <View style={[styles.achieveIcon, { backgroundColor: c.surfaceVariant }]}>
              <MaterialIcons name="calculate" size={20} color={c.primary} />
            </View>
            <Text style={[styles.labelMd, { color: c.onSurface, textAlign: 'center' }]}>
              Algebra 100
            </Text>
          </View>
          <View
            style={[
              styles.achieveCard,
              { backgroundColor: c.surfaceContainerLow, borderColor: c.outlineVariant },
            ]}
          >
            <View style={[styles.achieveIcon, { backgroundColor: c.surfaceContainerHigh }]}>
              <MaterialIcons name="lock" size={20} color={c.onSurfaceVariant} />
            </View>
            <Text style={[styles.labelMd, { color: c.onSurfaceVariant, textAlign: 'center' }]}>
              500 Words
            </Text>
          </View>
        </View>
      </View>

      {/* Study Preferences & Settings */}
      <View
        style={[
          styles.settingsCard,
          { backgroundColor: c.surfaceContainerLowest, borderColor: c.outlineVariant },
        ]}
      >
        <View style={styles.settingRow}>
          <View style={styles.rowGapSm}>
            <MaterialIcons name="schedule" size={20} color={c.onSurfaceVariant} />
            <Text style={[styles.bodyMd, { color: c.onSurface }]}>Daily Study Goal</Text>
          </View>
          <Text style={[styles.monoSm, { color: c.primary }]}>25 min/day</Text>
        </View>

        <View style={[styles.divider, { backgroundColor: c.outlineVariant }]} />

        <View style={styles.settingRow}>
          <View style={styles.rowGapSm}>
            <MaterialIcons name="notifications" size={20} color={c.onSurfaceVariant} />
            <Text style={[styles.bodyMd, { color: c.onSurface }]}>Gentle Evening Reminder</Text>
          </View>
          <Text style={[styles.monoSm, { color: c.onSurfaceVariant }]}>19:30 EAT</Text>
        </View>

        <View style={[styles.divider, { backgroundColor: c.outlineVariant }]} />

        <View style={styles.settingRow}>
          <View style={styles.rowGapSm}>
            <MaterialIcons name="offline-pin" size={20} color={c.onSurfaceVariant} />
            <Text style={[styles.bodyMd, { color: c.onSurface }]}>Offline Practice Pack</Text>
          </View>
          <Text style={[styles.labelMd, { color: c.primary }]}>Synced</Text>
        </View>

        <View style={[styles.divider, { backgroundColor: c.outlineVariant }]} />

        <SpringPressable
          onPress={() => router.push('/onboarding')}
          style={styles.settingRow}
        >
          <View style={styles.rowGapSm}>
            <MaterialIcons name="tune" size={20} color={c.onSurfaceVariant} />
            <Text style={[styles.bodyMd, { color: c.onSurface }]}>Onboarding & Study Plan</Text>
          </View>
          <MaterialIcons name="chevron-right" size={20} color={c.onSurfaceVariant} />
        </SpringPressable>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  content: { paddingHorizontal: spacing.gutterMd, gap: spacing.gutterLg },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 12 },
  rowGapMd: { flex: 1, flexDirection: 'row', alignItems: 'center', gap: 14 },
  rowGapSm: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  rowBetween: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  flex1: { flex: 1, gap: 2 },
  avatar: { width: 56, height: 56, borderRadius: 28, alignItems: 'center', justifyContent: 'center' },
  avatarText: { fontSize: 20, fontWeight: '700' },
  nameText: { fontSize: 26, fontWeight: '600', letterSpacing: -0.3 },
  bodyMd: { fontSize: 15, fontWeight: '400', lineHeight: 22 },
  themeBtn: {
    width: 44,
    height: 44,
    borderRadius: 22,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  statsGrid: { flexDirection: 'row', gap: 8 },
  statCard: {
    flex: 1,
    borderRadius: radii.lg,
    borderWidth: 1,
    padding: spacing.gutterMd,
    gap: 4,
  },
  monoLg: { fontSize: 20, fontWeight: '600', fontVariant: ['tabular-nums'] },
  monoSm: { fontSize: 13, fontWeight: '600', fontVariant: ['tabular-nums'] },
  labelMd: { fontSize: 13, fontWeight: '600' },
  titleMd: { fontSize: 17, fontWeight: '600' },
  sectionGap: { gap: 8 },
  achieveCard: {
    flex: 1,
    borderRadius: radii.lg,
    borderWidth: 1,
    padding: spacing.gutterMd,
    alignItems: 'center',
    gap: 8,
  },
  achieveIcon: { width: 40, height: 40, borderRadius: 20, alignItems: 'center', justifyContent: 'center' },
  settingsCard: {
    borderRadius: radii.lg,
    borderWidth: 1,
    overflow: 'hidden',
  },
  settingRow: {
    padding: spacing.gutterMd,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 12,
  },
  divider: { height: 1, width: '100%' },
});
