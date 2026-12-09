import { MaterialIcons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { SpringPressable } from '@/components/spring-pressable';
import { useStitchColors } from '@/theme/colors';
import { radii, spacing } from '@/theme/tokens';

const WEEK_DAYS = [
  { label: 'M', done: true, heightPct: 55 },
  { label: 'T', done: true, heightPct: 75 },
  { label: 'W', done: true, heightPct: 45 },
  { label: 'T', done: true, heightPct: 90 },
  { label: 'F', done: true, heightPct: 65 },
  { label: 'S', done: false, today: true, dayNum: '8', heightPct: 50 },
  { label: 'S', done: false, today: false, dayNum: '9', heightPct: 15 },
];

export default function HomeDashboardScreen() {
  const c = useStitchColors();
  const insets = useSafeAreaInsets();
  const router = useRouter();

  return (
    <ScrollView
      style={[styles.container, { backgroundColor: c.surface }]}
      contentContainerStyle={[
        styles.content,
        { paddingTop: insets.top + spacing.gutterMd, paddingBottom: 112 },
      ]}
      showsVerticalScrollIndicator={false}
    >
      {/* Top Header */}
      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <Text style={[styles.dateText, { color: c.onSurfaceVariant }]}>
            Tuesday, Dec 8 · Addis Ababa
          </Text>
          <Text style={[styles.greetingText, { color: c.onSurface }]}>
            Hello, Abebe
          </Text>
        </View>
        <View style={styles.headerPills}>
          <View
            style={[
              styles.pillBadge,
              { backgroundColor: c.surfaceContainer, borderColor: c.outlineVariant },
            ]}
          >
            <MaterialIcons name="local-fire-department" size={16} color={c.secondary} />
            <Text style={[styles.pillText, { color: c.secondary }]}>14d</Text>
          </View>
          <View
            style={[
              styles.pillBadge,
              { backgroundColor: c.surfaceContainerLow, borderColor: c.outlineVariant },
            ]}
          >
            <MaterialIcons name="bolt" size={16} color={c.primary} />
            <Text style={[styles.pillText, { color: c.onSurface }]}>1,240 XP</Text>
          </View>
        </View>
      </View>

      {/* Level Progress & 7-Day Streak Strip */}
      <View
        style={[
          styles.card,
          { backgroundColor: c.surfaceContainerLowest, borderColor: c.outlineVariant },
        ]}
      >
        <View style={styles.rowBetween}>
          <View style={styles.rowGapSm}>
            <View style={[styles.iconBox, { backgroundColor: c.surfaceVariant }]}>
              <MaterialIcons name="workspace-premium" size={18} color={c.primary} />
            </View>
            <View>
              <Text style={[styles.labelLg, { color: c.onSurface }]}>
                Level 6 · Scholar
              </Text>
              <Text style={[styles.labelMd, { color: c.onSurfaceVariant }]}>
                160 XP to Level 7
              </Text>
            </View>
          </View>
          <Text style={[styles.monoSm, { color: c.primary }]}>Target 1,480</Text>
        </View>

        <View style={[styles.progressTrack, { backgroundColor: c.surfaceContainer }]}>
          <View style={[styles.progressFill, { width: '78%', backgroundColor: c.primary }]} />
        </View>

        <View style={[styles.weekStrip, { borderTopColor: c.outlineVariant }]}>
          {WEEK_DAYS.map((day, i) => (
            <View key={i} style={styles.weekDayCol}>
              <Text style={[styles.labelMd, { color: c.onSurfaceVariant }]}>{day.label}</Text>
              {day.done ? (
                <View style={[styles.dayCircle, { backgroundColor: c.primary }]}>
                  <MaterialIcons name="check" size={15} color={c.onPrimary} />
                </View>
              ) : day.today ? (
                <View
                  style={[
                    styles.dayCircle,
                    {
                      backgroundColor: c.surfaceContainerHigh,
                      borderWidth: 1,
                      borderColor: c.primary,
                    },
                  ]}
                >
                  <Text style={[styles.monoSm, { color: c.primary }]}>{day.dayNum}</Text>
                </View>
              ) : (
                <View style={[styles.dayCircle, { backgroundColor: c.surfaceContainerLow }]}>
                  <Text style={[styles.monoSm, { color: c.onSurfaceVariant }]}>{day.dayNum}</Text>
                </View>
              )}
            </View>
          ))}
        </View>
      </View>

      {/* Daily Goal + Continue Learning Hero Card */}
      <View
        style={[
          styles.cardPad,
          { backgroundColor: c.surfaceContainerLowest, borderColor: c.outlineVariant },
        ]}
      >
        <View style={styles.rowBetween}>
          <View style={styles.heroTextCol}>
            <Text style={[styles.labelMd, { color: c.primary }]}>Continue Learning</Text>
            <Text style={[styles.titleLg, { color: c.onSurface }]}>Quadratic Equations</Text>
            <Text style={[styles.bodyMd, { color: c.onSurfaceVariant }]}>
              Advanced Math · Question 3 of 10
            </Text>
          </View>

          <View
            style={[
              styles.ringWrap,
              { borderColor: c.primary, backgroundColor: c.surfaceContainerLow },
            ]}
          >
            <View style={styles.ringCenter}>
              <Text style={[styles.monoSm, { color: c.onSurface }]}>18m</Text>
              <Text style={[styles.labelSm, { color: c.onSurfaceVariant }]}>/25</Text>
            </View>
          </View>
        </View>

        <SpringPressable
          onPress={() => router.push('/practice-session')}
          style={[styles.primaryButton, { backgroundColor: c.primary }]}
        >
          <MaterialIcons name="play-arrow" size={20} color={c.onPrimary} />
          <Text style={[styles.primaryButtonText, { color: c.onPrimary }]}>
            Resume 10-min Practice
          </Text>
        </SpringPressable>
      </View>

      {/* Daily Missions */}
      <View style={styles.sectionGap}>
        <View style={styles.rowBetween}>
          <Text style={[styles.titleMd, { color: c.onSurface }]}>Daily Missions</Text>
          <Text style={[styles.labelMd, { color: c.onSurfaceVariant }]}>1 of 3 complete</Text>
        </View>

        {/* Mission 1 */}
        <View
          style={[
            styles.card,
            { backgroundColor: c.surfaceContainerLow, borderColor: c.outlineVariant },
          ]}
        >
          <View style={styles.rowGapSm}>
            <View style={[styles.missionCheck, { backgroundColor: c.primary }]}>
              <MaterialIcons name="check" size={18} color={c.onPrimary} />
            </View>
            <View>
              <Text style={[styles.labelLg, { color: c.onSurface }]}>
                Review 10 vocabulary words
              </Text>
              <Text style={[styles.labelMd, { color: c.primary }]}>Completed · +30 XP</Text>
            </View>
          </View>
        </View>

        {/* Mission 2 */}
        <View
          style={[
            styles.card,
            { backgroundColor: c.surfaceContainerLowest, borderColor: c.outlineVariant },
          ]}
        >
          <View style={styles.rowBetween}>
            <Text style={[styles.labelLg, { color: c.onSurface }]}>Solve 8 Math questions</Text>
            <Text style={[styles.monoSm, { color: c.onSurfaceVariant }]}>5/8 · +40 XP</Text>
          </View>
          <View style={[styles.miniTrack, { backgroundColor: c.surfaceContainer }]}>
            <View style={[styles.miniFill, { width: '62%', backgroundColor: c.secondary }]} />
          </View>
        </View>

        {/* Mission 3 */}
        <View
          style={[
            styles.card,
            { backgroundColor: c.surfaceContainerLowest, borderColor: c.outlineVariant },
          ]}
        >
          <View style={styles.rowBetween}>
            <Text style={[styles.labelLg, { color: c.onSurface }]}>
              Complete 1 Reading passage
            </Text>
            <Text style={[styles.monoSm, { color: c.onSurfaceVariant }]}>0/1 · +35 XP</Text>
          </View>
          <View style={[styles.miniTrack, { backgroundColor: c.surfaceContainer }]}>
            <View style={[styles.miniFill, { width: '0%', backgroundColor: c.primary }]} />
          </View>
        </View>
      </View>

      {/* Recommended Focus */}
      <View style={styles.sectionGap}>
        <Text style={[styles.titleMd, { color: c.onSurface }]}>Recommended Focus</Text>
        <SpringPressable
          onPress={() => router.push('/english-practice')}
          style={[
            styles.cardInteractive,
            { backgroundColor: c.surfaceContainerLowest, borderColor: c.outlineVariant },
          ]}
        >
          <View style={styles.flex1}>
            <View
              style={[
                styles.errorBadge,
                { backgroundColor: c.errorContainer, alignSelf: 'flex-start' },
              ]}
            >
              <Text style={[styles.labelMd, { color: c.onErrorContainer }]}>
                Needs review · 54%
              </Text>
            </View>
            <Text style={[styles.titleMd, { color: c.onSurface, marginTop: 4 }]}>
              Standard English Conventions
            </Text>
            <Text style={[styles.bodyMd, { color: c.onSurfaceVariant }]}>
              Clauses & punctuation · 6-question drill
            </Text>
          </View>
          <MaterialIcons name="chevron-right" size={22} color={c.onSurfaceVariant} />
        </SpringPressable>
      </View>

      {/* Weekly Activity */}
      <View
        style={[
          styles.cardPad,
          { backgroundColor: c.surfaceContainerLowest, borderColor: c.outlineVariant },
        ]}
      >
        <View style={styles.rowBetween}>
          <Text style={[styles.titleMd, { color: c.onSurface }]}>Weekly Activity</Text>
          <Text style={[styles.monoSm, { color: c.primary }]}>142 min total</Text>
        </View>
        <View style={styles.chartRow}>
          {WEEK_DAYS.map((day, idx) => (
            <View key={idx} style={styles.chartCol}>
              <View style={styles.chartBarWrap}>
                <View
                  style={[
                    styles.chartBar,
                    {
                      height: `${day.heightPct}%`,
                      backgroundColor: day.today
                        ? c.secondary
                        : day.done
                          ? c.primary
                          : c.surfaceContainerHigh,
                    },
                  ]}
                />
              </View>
              <Text
                style={[
                  styles.labelMd,
                  { color: day.today ? c.onSurface : c.onSurfaceVariant },
                ]}
              >
                {day.label}
              </Text>
            </View>
          ))}
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  content: { paddingHorizontal: spacing.gutterMd, gap: spacing.gutterLg },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', gap: 8 },
  headerLeft: { flex: 1, gap: 4 },
  dateText: { fontSize: 13, fontWeight: '600' },
  greetingText: { fontSize: 32, fontWeight: '700', letterSpacing: -0.4 },
  headerPills: { flexDirection: 'row', alignItems: 'center', gap: 8, paddingTop: 4 },
  pillBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: radii.full,
    borderWidth: 1,
  },
  pillText: { fontSize: 13, fontWeight: '600' },
  card: {
    borderRadius: radii.lg,
    borderWidth: 1,
    padding: spacing.gutterMd,
    gap: spacing.gutterMd,
  },
  cardPad: {
    borderRadius: radii.lg,
    borderWidth: 1,
    padding: spacing.cardPad,
    gap: spacing.gutterMd,
  },
  cardInteractive: {
    borderRadius: radii.lg,
    borderWidth: 1,
    padding: spacing.gutterMd,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: spacing.gutterMd,
  },
  rowBetween: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 8 },
  rowGapSm: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  iconBox: { width: 32, height: 32, borderRadius: radii.md, alignItems: 'center', justifyContent: 'center' },
  labelLg: { fontSize: 15, fontWeight: '600' },
  labelMd: { fontSize: 13, fontWeight: '600' },
  labelSm: { fontSize: 12, fontWeight: '500' },
  titleLg: { fontSize: 20, fontWeight: '600' },
  titleMd: { fontSize: 17, fontWeight: '600' },
  bodyMd: { fontSize: 15, fontWeight: '400', lineHeight: 22 },
  monoSm: { fontSize: 13, fontWeight: '600', fontVariant: ['tabular-nums'] },
  progressTrack: { height: 8, borderRadius: radii.full, overflow: 'hidden', width: '100%' },
  progressFill: { height: '100%', borderRadius: radii.full },
  miniTrack: { height: 6, borderRadius: radii.full, overflow: 'hidden', width: '100%' },
  miniFill: { height: '100%', borderRadius: radii.full },
  weekStrip: { flexDirection: 'row', justifyContent: 'space-between', paddingTop: 10, borderTopWidth: 1 },
  weekDayCol: { alignItems: 'center', gap: 4 },
  dayCircle: { width: 28, height: 28, borderRadius: 14, alignItems: 'center', justifyContent: 'center' },
  heroTextCol: { flex: 1, gap: 4 },
  ringWrap: {
    width: 64,
    height: 64,
    borderRadius: 32,
    borderWidth: 5,
    alignItems: 'center',
    justifyContent: 'center',
  },
  ringCenter: { alignItems: 'center', justifyContent: 'center' },
  primaryButton: {
    minHeight: 48,
    borderRadius: radii.md,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    paddingHorizontal: 20,
  },
  primaryButtonText: { fontSize: 15, fontWeight: '600' },
  sectionGap: { gap: spacing.gutterSm },
  missionCheck: { width: 32, height: 32, borderRadius: 16, alignItems: 'center', justifyContent: 'center' },
  errorBadge: { paddingHorizontal: 8, paddingVertical: 4, borderRadius: radii.full },
  flex1: { flex: 1, gap: 2 },
  chartRow: { flexDirection: 'row', alignItems: 'flex-end', justifyContent: 'space-between', height: 96, paddingTop: 8 },
  chartCol: { flex: 1, alignItems: 'center', gap: 6, height: '100%', justifyContent: 'flex-end' },
  chartBarWrap: { flex: 1, width: 20, justifyContent: 'flex-end' },
  chartBar: { width: '100%', borderRadius: radii.sm },
});
