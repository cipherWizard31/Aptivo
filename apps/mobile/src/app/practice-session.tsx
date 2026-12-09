import { MaterialIcons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { SpringPressable } from '@/components/spring-pressable';
import { useStitchColors } from '@/theme/colors';
import { radii, spacing } from '@/theme/tokens';

const OPTIONS = [
  { id: 'A', text: 'x = 2 and x = -6' },
  { id: 'B', text: 'x = -2 and x = 6', correct: true },
  { id: 'C', text: 'x = 3 and x = -4' },
  { id: 'D', text: 'x = -3 and x = 4' },
];

export default function QuestionPracticeScreen() {
  const c = useStitchColors();
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const [selected, setSelected] = useState<string | null>(null);
  const [checked, setChecked] = useState(false);

  const handleCheck = () => {
    if (!selected) return;
    if (!checked) {
      setChecked(true);
    } else {
      router.push('/session-summary');
    }
  };

  return (
    <View style={[styles.container, { backgroundColor: c.surface }]}>
      <ScrollView
        contentContainerStyle={[
          styles.content,
          { paddingTop: spacing.gutterMd, paddingBottom: insets.bottom + 100 },
        ]}
        showsVerticalScrollIndicator={false}
      >
        {/* Top Progress & Timer */}
        <View style={styles.rowBetween}>
          <Text style={[styles.labelMd, { color: c.onSurfaceVariant }]}>
            Question 3 of 10 · Advanced Math
          </Text>
          <View style={[styles.timerPill, { backgroundColor: c.surfaceContainer }]}>
            <MaterialIcons name="timer" size={14} color={c.primary} />
            <Text style={[styles.monoSm, { color: c.primary }]}>18:42</Text>
          </View>
        </View>

        <View style={[styles.progressTrack, { backgroundColor: c.surfaceContainer }]}>
          <View style={[styles.progressFill, { width: '30%', backgroundColor: c.primary }]} />
        </View>

        {/* Question Card */}
        <View
          style={[
            styles.questionCard,
            { backgroundColor: c.surfaceContainerLowest, borderColor: c.outlineVariant },
          ]}
        >
          <Text style={[styles.questionText, { color: c.onSurface }]}>
            If x² - 4x - 12 = 0, what are the solutions for x?
          </Text>
        </View>

        {/* Answer Options */}
        <View style={styles.optionsList}>
          {OPTIONS.map((opt) => {
            const isSelected = selected === opt.id;
            const showCorrect = checked && opt.correct;
            const showWrong = checked && isSelected && !opt.correct;

            let bg = c.surfaceContainerLowest;
            let border = c.outlineVariant;
            let badgeBg = c.surfaceContainer;
            let badgeText = c.onSurfaceVariant;

            if (showCorrect) {
              bg = c.surfaceVariant;
              border = c.primary;
              badgeBg = c.primary;
              badgeText = c.onPrimary;
            } else if (showWrong) {
              bg = c.errorContainer;
              border = c.error;
              badgeBg = c.error;
              badgeText = c.onError;
            } else if (isSelected) {
              bg = c.surfaceContainerLow;
              border = c.primary;
              badgeBg = c.primary;
              badgeText = c.onPrimary;
            }

            return (
              <SpringPressable
                key={opt.id}
                onPress={() => !checked && setSelected(opt.id)}
                style={[styles.optionCard, { backgroundColor: bg, borderColor: border }]}
              >
                <View style={[styles.optionBadge, { backgroundColor: badgeBg }]}>
                  <Text style={[styles.labelMd, { color: badgeText }]}>{opt.id}</Text>
                </View>
                <Text style={[styles.bodyLg, { color: showWrong ? c.onErrorContainer : c.onSurface, flex: 1 }]}>
                  {opt.text}
                </Text>
                {showCorrect && <MaterialIcons name="check-circle" size={20} color={c.primary} />}
                {showWrong && <MaterialIcons name="cancel" size={20} color={c.error} />}
              </SpringPressable>
            );
          })}
        </View>

        {/* Explanation */}
        {checked && (
          <View
            style={[
              styles.explanationCard,
              { backgroundColor: c.surfaceContainerLow, borderColor: c.outlineVariant },
            ]}
          >
            <Text style={[styles.labelLg, { color: c.primary }]}>Explanation</Text>
            <Text style={[styles.bodyMd, { color: c.onSurface }]}>
              Factor x² - 4x - 12 = 0 into (x - 6)(x + 2) = 0. Setting each factor to zero gives x = 6 and x = -2.
            </Text>
          </View>
        )}
      </ScrollView>

      {/* Bottom Action Bar */}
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
          onPress={handleCheck}
          disabled={!selected}
          style={[
            styles.primaryBtn,
            {
              backgroundColor: selected ? c.primary : c.surfaceContainerHigh,
            },
          ]}
        >
          <Text
            style={[
              styles.labelLg,
              { color: selected ? c.onPrimary : c.onSurfaceVariant },
            ]}
          >
            {checked ? 'Finish & View Summary' : 'Check Answer'}
          </Text>
        </SpringPressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  content: { paddingHorizontal: spacing.gutterMd, gap: spacing.gutterMd },
  rowBetween: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  timerPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: radii.full,
  },
  labelMd: { fontSize: 13, fontWeight: '600' },
  labelLg: { fontSize: 15, fontWeight: '600' },
  monoSm: { fontSize: 13, fontWeight: '600', fontVariant: ['tabular-nums'] },
  progressTrack: { height: 6, borderRadius: radii.full, overflow: 'hidden' },
  progressFill: { height: '100%', borderRadius: radii.full },
  questionCard: {
    borderRadius: radii.lg,
    borderWidth: 1,
    padding: spacing.cardPad,
  },
  questionText: { fontSize: 19, fontWeight: '600', lineHeight: 28 },
  optionsList: { gap: spacing.gutterSm },
  optionCard: {
    borderRadius: radii.lg,
    borderWidth: 1.5,
    padding: spacing.gutterMd,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  optionBadge: {
    width: 30,
    height: 30,
    borderRadius: 15,
    alignItems: 'center',
    justifyContent: 'center',
  },
  bodyLg: { fontSize: 17, fontWeight: '400' },
  bodyMd: { fontSize: 15, fontWeight: '400', lineHeight: 22 },
  explanationCard: {
    borderRadius: radii.lg,
    borderWidth: 1,
    padding: spacing.gutterMd,
    gap: 6,
  },
  bottomBar: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    borderTopWidth: 1,
    paddingHorizontal: spacing.gutterMd,
    paddingTop: 12,
  },
  primaryBtn: {
    minHeight: 48,
    borderRadius: radii.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
