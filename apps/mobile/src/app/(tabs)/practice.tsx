import { MaterialIcons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { SpringPressable } from '@/components/spring-pressable';
import { useStitchColors } from '@/theme/colors';
import { radii, spacing } from '@/theme/tokens';

const MATH_DOMAINS = [
  { title: 'Algebra', desc: 'Linear equations, systems, and inequalities', pct: 78, route: '/practice-session' as const },
  { title: 'Advanced Math', desc: 'Quadratics, polynomials, and nonlinear functions', pct: 62, route: '/math-grid-in' as const },
  { title: 'Problem-Solving & Data Analysis', desc: 'Ratios, percentages, probability, and inference', pct: 71, route: '/practice-session' as const },
  { title: 'Geometry & Trigonometry', desc: 'Area, volume, circles, and right triangles', pct: 58, route: '/math-grid-in' as const },
];

const RW_DOMAINS = [
  { title: 'Information and Ideas', desc: 'Central ideas, evidence, and inferences', pct: 74, route: '/english-practice' as const },
  { title: 'Craft and Structure', desc: 'Words in context, analogies, cross-text links', pct: 69, route: '/english-practice' as const },
  { title: 'Expression of Ideas', desc: 'Rhetorical synthesis and logical transitions', pct: 81, route: '/english-practice' as const },
  { title: 'Standard English Conventions', desc: 'Boundaries, form, structure, and tense', pct: 54, route: '/english-practice' as const },
];

export default function LearnHubScreen() {
  const c = useStitchColors();
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const [difficulty, setDifficulty] = useState<'All' | 'Foundational' | 'Hard'>('All');
  const [subject, setSubject] = useState<'math' | 'rw'>('math');

  const domains = subject === 'math' ? MATH_DOMAINS : RW_DOMAINS;

  return (
    <ScrollView
      style={[styles.container, { backgroundColor: c.surface }]}
      contentContainerStyle={[
        styles.content,
        { paddingTop: insets.top + spacing.gutterMd, paddingBottom: 112 },
      ]}
      showsVerticalScrollIndicator={false}
    >
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.flex1}>
          <Text style={[styles.titleDisplay, { color: c.onSurface }]}>Learn</Text>
          <Text style={[styles.bodyMd, { color: c.onSurfaceVariant }]}>
            Official Digital SAT domains & timed drills
          </Text>
        </View>
        <View style={[styles.readyPill, { backgroundColor: c.surfaceContainer }]}>
          <Text style={[styles.monoSm, { color: c.primary }]}>68% ready</Text>
        </View>
      </View>

      {/* Timed Practice Banner */}
      <View
        style={[
          styles.bannerCard,
          { backgroundColor: c.surfaceContainerLowest, borderColor: c.outlineVariant },
        ]}
      >
        <View style={styles.flex1}>
          <View style={styles.rowGapXs}>
            <MaterialIcons name="timer" size={18} color={c.secondary} />
            <Text style={[styles.labelMd, { color: c.secondary }]}>Timed Module</Text>
          </View>
          <Text style={[styles.titleMd, { color: c.onSurface, marginTop: 2 }]}>
            Full SAT Mini-Mock
          </Text>
          <Text style={[styles.bodyMd, { color: c.onSurfaceVariant }]}>
            22 questions · 35 min
          </Text>
        </View>
        <SpringPressable
          onPress={() => router.push('/practice-session')}
          style={[styles.startBtn, { backgroundColor: c.primary }]}
        >
          <Text style={[styles.labelLg, { color: c.onPrimary }]}>Start</Text>
        </SpringPressable>
      </View>

      {/* Difficulty Filter */}
      <View style={styles.rowBetween}>
        <Text style={[styles.labelMd, { color: c.onSurfaceVariant }]}>Difficulty</Text>
        <View style={styles.rowGapXs}>
          {(['All', 'Foundational', 'Hard'] as const).map((item) => {
            const active = difficulty === item;
            return (
              <SpringPressable
                key={item}
                onPress={() => setDifficulty(item)}
                style={[
                  styles.diffPill,
                  {
                    backgroundColor: active ? c.primary : c.surfaceContainerLow,
                    borderColor: active ? c.primary : c.outlineVariant,
                    borderWidth: active ? 0 : 1,
                  },
                ]}
              >
                <Text
                  style={[
                    styles.labelMd,
                    { color: active ? c.onPrimary : c.onSurfaceVariant },
                  ]}
                >
                  {item}
                </Text>
              </SpringPressable>
            );
          })}
        </View>
      </View>

      {/* Subject Tabs */}
      <View style={[styles.tabBar, { backgroundColor: c.surfaceContainer }]}>
        <SpringPressable
          onPress={() => setSubject('math')}
          style={[
            styles.tabBtn,
            subject === 'math' && { backgroundColor: c.surfaceContainerLowest },
          ]}
        >
          <Text
            style={[
              styles.labelLg,
              { color: subject === 'math' ? c.onSurface : c.onSurfaceVariant },
            ]}
          >
            Mathematics
          </Text>
        </SpringPressable>
        <SpringPressable
          onPress={() => setSubject('rw')}
          style={[
            styles.tabBtn,
            subject === 'rw' && { backgroundColor: c.surfaceContainerLowest },
          ]}
        >
          <Text
            style={[
              styles.labelLg,
              { color: subject === 'rw' ? c.onSurface : c.onSurfaceVariant },
            ]}
          >
            Reading & Writing
          </Text>
        </SpringPressable>
      </View>

      {/* Domain Cards */}
      <View style={styles.domainList}>
        {domains.map((domain) => {
          const isLow = domain.pct < 60;
          const barColor = isLow ? c.secondary : c.primary;
          return (
            <SpringPressable
              key={domain.title}
              onPress={() => router.push(domain.route)}
              style={[
                styles.domainCard,
                { backgroundColor: c.surfaceContainerLowest, borderColor: c.outlineVariant },
              ]}
            >
              <View style={styles.rowBetween}>
                <Text style={[styles.titleMd, { color: c.onSurface }]}>{domain.title}</Text>
                <Text style={[styles.monoSm, { color: barColor }]}>{domain.pct}%</Text>
              </View>
              <Text style={[styles.bodyMd, { color: c.onSurfaceVariant }]}>{domain.desc}</Text>
              <View style={[styles.track, { backgroundColor: c.surfaceContainer }]}>
                <View style={[styles.fill, { width: `${domain.pct}%`, backgroundColor: barColor }]} />
              </View>
            </SpringPressable>
          );
        })}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  content: { paddingHorizontal: spacing.gutterMd, gap: spacing.gutterLg },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 12 },
  flex1: { flex: 1, gap: 4 },
  titleDisplay: { fontSize: 32, fontWeight: '700', letterSpacing: -0.4 },
  bodyMd: { fontSize: 15, fontWeight: '400', lineHeight: 22 },
  readyPill: { paddingHorizontal: 12, paddingVertical: 6, borderRadius: radii.full },
  monoSm: { fontSize: 13, fontWeight: '600', fontVariant: ['tabular-nums'] },
  bannerCard: {
    borderRadius: radii.lg,
    borderWidth: 1,
    padding: spacing.cardPad,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 12,
  },
  rowGapXs: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  rowBetween: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 8 },
  labelMd: { fontSize: 13, fontWeight: '600' },
  labelLg: { fontSize: 15, fontWeight: '600' },
  titleMd: { fontSize: 17, fontWeight: '600' },
  startBtn: {
    minHeight: 44,
    paddingHorizontal: 18,
    borderRadius: radii.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  diffPill: {
    minHeight: 36,
    paddingHorizontal: 12,
    borderRadius: radii.full,
    alignItems: 'center',
    justifyContent: 'center',
  },
  tabBar: {
    flexDirection: 'row',
    padding: 4,
    borderRadius: radii.md,
    gap: 4,
  },
  tabBtn: {
    flex: 1,
    minHeight: 44,
    borderRadius: radii.sm,
    alignItems: 'center',
    justifyContent: 'center',
  },
  domainList: { gap: spacing.gutterSm },
  domainCard: {
    borderRadius: radii.lg,
    borderWidth: 1,
    padding: spacing.cardPad,
    gap: 10,
  },
  track: { height: 6, borderRadius: radii.full, overflow: 'hidden', width: '100%' },
  fill: { height: '100%', borderRadius: radii.full },
});
