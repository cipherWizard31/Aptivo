import { MaterialIcons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { SpringPressable } from '@/components/spring-pressable';
import { useStitchColors } from '@/theme/colors';
import { radii, spacing } from '@/theme/tokens';

const TARGET_SCORES = ['1200+', '1350+', '1480+', '1550+'];
const DAILY_GOALS = ['15 min/day', '25 min/day', '45 min/day'];

export default function OnboardingScreen() {
  const c = useStitchColors();
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const [targetScore, setTargetScore] = useState('1480+');
  const [dailyGoal, setDailyGoal] = useState('25 min/day');

  return (
    <View style={[styles.container, { backgroundColor: c.surface }]}>
      <ScrollView
        contentContainerStyle={[
          styles.content,
          { paddingTop: spacing.gutterLg, paddingBottom: insets.bottom + 100 },
        ]}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.header}>
          <View style={[styles.logoBox, { backgroundColor: c.primary }]}>
            <MaterialIcons name="school" size={28} color={c.onPrimary} />
          </View>
          <Text style={[styles.titleDisplay, { color: c.onSurface }]}>
            Personalize Your SAT Plan
          </Text>
          <Text style={[styles.bodyMd, { color: c.onSurfaceVariant }]}>
            Set your target score and daily study rhythm. You can adjust these anytime in Profile.
          </Text>
        </View>

        {/* Target Score */}
        <View style={styles.sectionGap}>
          <Text style={[styles.titleMd, { color: c.onSurface }]}>Target SAT Score</Text>
          <View style={styles.gridRow}>
            {TARGET_SCORES.map((score) => {
              const active = targetScore === score;
              return (
                <SpringPressable
                  key={score}
                  onPress={() => setTargetScore(score)}
                  style={[
                    styles.choicePill,
                    {
                      backgroundColor: active ? c.primary : c.surfaceContainerLowest,
                      borderColor: active ? c.primary : c.outlineVariant,
                    },
                  ]}
                >
                  <Text
                    style={[
                      styles.labelLg,
                      { color: active ? c.onPrimary : c.onSurface },
                    ]}
                  >
                    {score}
                  </Text>
                </SpringPressable>
              );
            })}
          </View>
        </View>

        {/* Daily Study Goal */}
        <View style={styles.sectionGap}>
          <Text style={[styles.titleMd, { color: c.onSurface }]}>Daily Study Goal</Text>
          <View style={styles.listGap}>
            {DAILY_GOALS.map((goal) => {
              const active = dailyGoal === goal;
              return (
                <SpringPressable
                  key={goal}
                  onPress={() => setDailyGoal(goal)}
                  style={[
                    styles.goalCard,
                    {
                      backgroundColor: active ? c.surfaceVariant : c.surfaceContainerLowest,
                      borderColor: active ? c.primary : c.outlineVariant,
                    },
                  ]}
                >
                  <Text style={[styles.labelLg, { color: c.onSurface }]}>{goal}</Text>
                  <MaterialIcons
                    name={active ? 'radio-button-checked' : 'radio-button-unchecked'}
                    size={22}
                    color={active ? c.primary : c.onSurfaceVariant}
                  />
                </SpringPressable>
              );
            })}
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
          <Text style={[styles.labelLg, { color: c.onPrimary }]}>Save & Start Learning</Text>
        </SpringPressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  content: { paddingHorizontal: spacing.gutterMd, gap: spacing.gutterLg },
  header: { gap: 10 },
  logoBox: { width: 52, height: 52, borderRadius: radii.lg, alignItems: 'center', justifyContent: 'center' },
  titleDisplay: { fontSize: 28, fontWeight: '700', letterSpacing: -0.3 },
  bodyMd: { fontSize: 15, fontWeight: '400', lineHeight: 22 },
  sectionGap: { gap: 12 },
  titleMd: { fontSize: 17, fontWeight: '600' },
  gridRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  choicePill: {
    minHeight: 44,
    paddingHorizontal: 18,
    borderRadius: radii.md,
    borderWidth: 1.5,
    alignItems: 'center',
    justifyContent: 'center',
  },
  listGap: { gap: 8 },
  goalCard: {
    borderRadius: radii.lg,
    borderWidth: 1.5,
    padding: spacing.gutterMd,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  labelLg: { fontSize: 15, fontWeight: '600' },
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

