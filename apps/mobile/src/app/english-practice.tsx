import { MaterialIcons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { SpringPressable } from '@/components/spring-pressable';
import { useStitchColors } from '@/theme/colors';
import { radii, spacing } from '@/theme/tokens';

const CHOICES = [
  { id: 'A', text: 'NO CHANGE (however,)' },
  { id: 'B', text: 'however;' },
  { id: 'C', text: 'however,', correct: true },
  { id: 'D', text: 'however' },
];

export default function EnglishPracticeScreen() {
  const c = useStitchColors();
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const [selected, setSelected] = useState<string | null>(null);
  const [checked, setChecked] = useState(false);

  return (
    <View style={[styles.container, { backgroundColor: c.surface }]}>
      <ScrollView
        contentContainerStyle={[
          styles.content,
          { paddingTop: spacing.gutterMd, paddingBottom: insets.bottom + 100 },
        ]}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.rowBetween}>
          <Text style={[styles.labelMd, { color: c.onSurfaceVariant }]}>
            Reading & Writing · Conventions
          </Text>
          <View style={[styles.badge, { backgroundColor: c.surfaceContainer }]}>
            <Text style={[styles.monoSm, { color: c.primary }]}>Q 2 / 6</Text>
          </View>
        </View>

        {/* Passage Card */}
        <View
          style={[
            styles.passageCard,
            { backgroundColor: c.surfaceContainerLowest, borderColor: c.outlineVariant },
          ]}
        >
          <Text style={[styles.labelMd, { color: c.primary }]}>PASSAGE</Text>
          <Text style={[styles.bodyLg, { color: c.onSurface }]}>
            Ethiopian coffee ceremonies are celebrated for their hospitality and unhurried pace. The roasting of green beans,{' '}
            <Text style={{ textDecorationLine: 'underline', fontWeight: '700', color: c.primary }}>
              however,
            </Text>{' '}
            requires careful attention to temperature and aroma so that the brew retains its floral notes.
          </Text>
        </View>

        <Text style={[styles.titleMd, { color: c.onSurface }]}>
          Which choice completes the text so that it conforms to the conventions of Standard English?
        </Text>

        <View style={styles.optionsList}>
          {CHOICES.map((opt) => {
            const isSelected = selected === opt.id;
            const showCorrect = checked && opt.correct;
            const showWrong = checked && isSelected && !opt.correct;

            return (
              <SpringPressable
                key={opt.id}
                onPress={() => !checked && setSelected(opt.id)}
                style={[
                  styles.optionCard,
                  {
                    backgroundColor: showCorrect
                      ? c.surfaceVariant
                      : showWrong
                        ? c.errorContainer
                        : isSelected
                          ? c.surfaceContainerLow
                          : c.surfaceContainerLowest,
                    borderColor: showCorrect || isSelected ? c.primary : showWrong ? c.error : c.outlineVariant,
                  },
                ]}
              >
                <View
                  style={[
                    styles.optionBadge,
                    {
                      backgroundColor: showCorrect || isSelected ? c.primary : showWrong ? c.error : c.surfaceContainer,
                    },
                  ]}
                >
                  <Text
                    style={[
                      styles.labelMd,
                      {
                        color: showCorrect || isSelected ? c.onPrimary : showWrong ? c.onError : c.onSurfaceVariant,
                      },
                    ]}
                  >
                    {opt.id}
                  </Text>
                </View>
                <Text style={[styles.bodyMd, { color: showWrong ? c.onErrorContainer : c.onSurface, flex: 1 }]}>
                  {opt.text}
                </Text>
                {showCorrect && <MaterialIcons name="check-circle" size={20} color={c.primary} />}
              </SpringPressable>
            );
          })}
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
          onPress={() => {
            if (!selected) return;
            if (!checked) setChecked(true);
            else router.push('/session-summary');
          }}
          disabled={!selected}
          style={[
            styles.primaryBtn,
            { backgroundColor: selected ? c.primary : c.surfaceContainerHigh },
          ]}
        >
          <Text style={[styles.labelLg, { color: selected ? c.onPrimary : c.onSurfaceVariant }]}>
            {checked ? 'Complete Drill' : 'Check Answer'}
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
  badge: { paddingHorizontal: 10, paddingVertical: 4, borderRadius: radii.full },
  labelMd: { fontSize: 13, fontWeight: '600' },
  labelLg: { fontSize: 15, fontWeight: '600' },
  monoSm: { fontSize: 13, fontWeight: '600', fontVariant: ['tabular-nums'] },
  passageCard: {
    borderRadius: radii.lg,
    borderWidth: 1,
    padding: spacing.cardPad,
    gap: 8,
  },
  bodyLg: { fontSize: 17, fontWeight: '400', lineHeight: 26 },
  bodyMd: { fontSize: 15, fontWeight: '500' },
  titleMd: { fontSize: 17, fontWeight: '600', lineHeight: 24 },
  optionsList: { gap: spacing.gutterSm },
  optionCard: {
    borderRadius: radii.lg,
    borderWidth: 1.5,
    padding: spacing.gutterMd,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  optionBadge: { width: 30, height: 30, borderRadius: 15, alignItems: 'center', justifyContent: 'center' },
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

