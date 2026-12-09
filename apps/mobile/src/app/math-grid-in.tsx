import { MaterialIcons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { SpringPressable } from '@/components/spring-pressable';
import { useStitchColors } from '@/theme/colors';
import { radii, spacing } from '@/theme/tokens';

const KEYPAD_ROWS = [
  ['1', '2', '3'],
  ['4', '5', '6'],
  ['7', '8', '9'],
  ['.', '0', '/'],
];

export default function MathGridInScreen() {
  const c = useStitchColors();
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const [value, setValue] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const append = (char: string) => {
    if (submitted) return;
    if (value.length >= 6) return;
    setValue((v) => v + char);
  };

  const backspace = () => {
    if (submitted) return;
    setValue((v) => v.slice(0, -1));
  };

  const isCorrect = value === '12';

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
            Student-Produced Response (SPR)
          </Text>
          <View style={[styles.badge, { backgroundColor: c.surfaceContainer }]}>
            <Text style={[styles.monoSm, { color: c.primary }]}>Geometry</Text>
          </View>
        </View>

        <View
          style={[
            styles.questionCard,
            { backgroundColor: c.surfaceContainerLowest, borderColor: c.outlineVariant },
          ]}
        >
          <Text style={[styles.questionText, { color: c.onSurface }]}>
            A right triangle has legs of length 5 and x, and a hypotenuse of length 13. What is the value of x?
          </Text>
        </View>

        {/* Answer Display Box */}
        <View
          style={[
            styles.displayBox,
            {
              backgroundColor: c.surfaceContainerLowest,
              borderColor: submitted ? (isCorrect ? c.primary : c.error) : c.primary,
            },
          ]}
        >
          <Text style={[styles.labelMd, { color: c.onSurfaceVariant }]}>Your Answer</Text>
          <Text style={[styles.answerText, { color: c.onSurface }]}>
            {value || '—'}
          </Text>
        </View>

        {submitted && (
          <View
            style={[
              styles.feedbackCard,
              {
                backgroundColor: isCorrect ? c.surfaceVariant : c.errorContainer,
              },
            ]}
          >
            <Text
              style={[
                styles.labelLg,
                { color: isCorrect ? c.primary : c.onErrorContainer },
              ]}
            >
              {isCorrect ? 'Correct! 5-12-13 right triangle.' : 'Not quite — the answer is 12 (5² + 12² = 13²).'}
            </Text>
          </View>
        )}

        {/* Custom Numeric Keypad */}
        <View style={styles.keypad}>
          {KEYPAD_ROWS.map((row, rIdx) => (
            <View key={rIdx} style={styles.keypadRow}>
              {row.map((key) => (
                <SpringPressable
                  key={key}
                  onPress={() => append(key)}
                  style={[
                    styles.keyBtn,
                    { backgroundColor: c.surfaceContainerLow, borderColor: c.outlineVariant },
                  ]}
                >
                  <Text style={[styles.keyText, { color: c.onSurface }]}>{key}</Text>
                </SpringPressable>
              ))}
            </View>
          ))}
          <View style={styles.keypadRow}>
            <SpringPressable
              onPress={() => !submitted && setValue((v) => (v.startsWith('-') ? v.slice(1) : '-' + v))}
              style={[
                styles.keyBtn,
                { backgroundColor: c.surfaceContainerLow, borderColor: c.outlineVariant },
              ]}
            >
              <Text style={[styles.keyText, { color: c.onSurface }]}>-/+</Text>
            </SpringPressable>
            <SpringPressable
              onPress={backspace}
              style={[
                styles.keyBtn,
                { flex: 2, backgroundColor: c.surfaceContainer, borderColor: c.outlineVariant },
              ]}
            >
              <MaterialIcons name="backspace" size={20} color={c.onSurface} />
            </SpringPressable>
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
          onPress={() => {
            if (!value) return;
            if (!submitted) setSubmitted(true);
            else router.push('/session-summary');
          }}
          disabled={!value}
          style={[
            styles.primaryBtn,
            { backgroundColor: value ? c.primary : c.surfaceContainerHigh },
          ]}
        >
          <Text style={[styles.labelLg, { color: value ? c.onPrimary : c.onSurfaceVariant }]}>
            {submitted ? 'View Session Summary' : 'Submit Answer'}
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
  questionCard: { borderRadius: radii.lg, borderWidth: 1, padding: spacing.cardPad },
  questionText: { fontSize: 18, fontWeight: '600', lineHeight: 26 },
  displayBox: {
    borderRadius: radii.lg,
    borderWidth: 2,
    padding: spacing.gutterMd,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  answerText: { fontSize: 24, fontWeight: '700', fontVariant: ['tabular-nums'] },
  feedbackCard: { borderRadius: radii.md, padding: spacing.gutterMd },
  keypad: { gap: 8 },
  keypadRow: { flexDirection: 'row', gap: 8 },
  keyBtn: {
    flex: 1,
    minHeight: 52,
    borderRadius: radii.md,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  keyText: { fontSize: 20, fontWeight: '600' },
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

