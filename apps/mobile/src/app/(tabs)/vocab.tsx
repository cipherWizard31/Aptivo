import { MaterialIcons } from '@expo/vector-icons';
import React, { useState } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { SpringPressable } from '@/components/spring-pressable';
import { useStitchColors } from '@/theme/colors';
import { radii, spacing } from '@/theme/tokens';

const VOCAB_DECK = [
  {
    word: 'Corroborate',
    ipa: '/kəˈrɒb.ə.reɪt/',
    pos: 'Verb · High-Frequency SAT',
    definition: 'To confirm or give support to a statement, theory, or finding with evidence.',
    context: '“Ice-core samples from the Ethiopian highlands corroborate the team’s climate model.”',
    synonyms: 'substantiate, verify',
    antonyms: 'contradict, refute',
  },
  {
    word: 'Ubiquitous',
    ipa: '/juːˈbɪk.wɪ.təs/',
    pos: 'Adjective · High-Frequency SAT',
    definition: 'Present, appearing, or found everywhere at the same time.',
    context: '“Solar microgrids have become ubiquitous across rural communities in the region.”',
    synonyms: 'omnipresent, pervasive',
    antonyms: 'rare, scarce',
  },
  {
    word: 'Ephemeral',
    ipa: '/ɪˈfɛm.ər.əl/',
    pos: 'Adjective · High-Frequency SAT',
    definition: 'Lasting for a very short time; transitory.',
    context: '“The desert bloom was ephemeral, fading within days of the brief rainfall.”',
    synonyms: 'fleeting, transient',
    antonyms: 'enduring, permanent',
  },
];

export default function VocabularyTrainerScreen() {
  const c = useStitchColors();
  const insets = useSafeAreaInsets();
  const [mode, setMode] = useState<'daily' | 'difficult'>('daily');
  const [index, setIndex] = useState(0);
  const [bookmarked, setBookmarked] = useState(false);

  const card = VOCAB_DECK[index % VOCAB_DECK.length];

  const handleNext = () => {
    setIndex((prev) => (prev + 1) % VOCAB_DECK.length);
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
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.flex1}>
          <Text style={[styles.titleDisplay, { color: c.onSurface }]}>Vocabulary</Text>
          <Text style={[styles.bodyMd, { color: c.onSurfaceVariant }]}>
            Daily goal: 12 / 15 words reviewed
          </Text>
        </View>
        <View style={[styles.masteredPill, { backgroundColor: c.surfaceContainer }]}>
          <Text style={[styles.monoSm, { color: c.primary }]}>148 mastered</Text>
        </View>
      </View>

      {/* Mastery Progress Bar */}
      <View style={[styles.progressTrack, { backgroundColor: c.surfaceContainer }]}>
        <View style={[styles.progressFill, { width: '80%', backgroundColor: c.primary }]} />
      </View>

      {/* Mode Switcher */}
      <View style={[styles.tabBar, { backgroundColor: c.surfaceContainer }]}>
        <SpringPressable
          onPress={() => setMode('daily')}
          style={[
            styles.tabBtn,
            mode === 'daily' && { backgroundColor: c.surfaceContainerLowest },
          ]}
        >
          <MaterialIcons
            name="style"
            size={18}
            color={mode === 'daily' ? c.onSurface : c.onSurfaceVariant}
          />
          <Text
            style={[
              styles.labelLg,
              { color: mode === 'daily' ? c.onSurface : c.onSurfaceVariant },
            ]}
          >
            Daily Deck
          </Text>
        </SpringPressable>
        <SpringPressable
          onPress={() => setMode('difficult')}
          style={[
            styles.tabBtn,
            mode === 'difficult' && { backgroundColor: c.surfaceContainerLowest },
          ]}
        >
          <MaterialIcons
            name="bookmark"
            size={18}
            color={mode === 'difficult' ? c.onSurface : c.onSurfaceVariant}
          />
          <Text
            style={[
              styles.labelLg,
              { color: mode === 'difficult' ? c.onSurface : c.onSurfaceVariant },
            ]}
          >
            Difficult (9)
          </Text>
        </SpringPressable>
      </View>

      {/* Flashcard */}
      <View
        style={[
          styles.flashcard,
          { backgroundColor: c.surfaceContainerLowest, borderColor: c.outlineVariant },
        ]}
      >
        <View style={styles.rowBetween}>
          <View style={[styles.posBadge, { backgroundColor: c.surfaceVariant }]}>
            <Text style={[styles.labelMd, { color: c.primary }]}>{card.pos}</Text>
          </View>
          <SpringPressable
            onPress={() => setBookmarked((b) => !b)}
            style={[styles.bookmarkBtn, { backgroundColor: c.surfaceContainerLow }]}
          >
            <MaterialIcons
              name={bookmarked ? 'bookmark' : 'bookmark-border'}
              size={18}
              color={bookmarked ? c.primary : c.onSurfaceVariant}
            />
          </SpringPressable>
        </View>

        <View style={styles.wordBlock}>
          <Text style={[styles.wordTitle, { color: c.onSurface }]}>{card.word}</Text>
          <Text style={[styles.monoSm, { color: c.onSurfaceVariant }]}>{card.ipa}</Text>
        </View>

        <View style={[styles.meaningBlock, { borderTopColor: c.outlineVariant }]}>
          <View style={styles.gapXs}>
            <Text style={[styles.labelMd, { color: c.onSurfaceVariant }]}>Definition</Text>
            <Text style={[styles.bodyLg, { color: c.onSurface }]}>{card.definition}</Text>
          </View>

          <View style={[styles.contextBox, { backgroundColor: c.surfaceContainerLow }]}>
            <Text style={[styles.labelMd, { color: c.onSurfaceVariant }]}>SAT Context</Text>
            <Text style={[styles.bodyMd, { color: c.onSurface }]}>{card.context}</Text>
          </View>

          <View style={styles.synAntRow}>
            <View style={styles.flex1}>
              <Text style={[styles.labelMd, { color: c.onSurfaceVariant }]}>Synonyms</Text>
              <Text style={[styles.bodyMd, { color: c.primary }]}>{card.synonyms}</Text>
            </View>
            <View style={styles.flex1}>
              <Text style={[styles.labelMd, { color: c.onSurfaceVariant }]}>Antonyms</Text>
              <Text style={[styles.bodyMd, { color: c.error }]}>{card.antonyms}</Text>
            </View>
          </View>
        </View>
      </View>

      {/* Spaced-Repetition Actions */}
      <View style={styles.gapSm}>
        <Text style={[styles.labelMd, { color: c.onSurfaceVariant, textAlign: 'center' }]}>
          How well did you recall this word?
        </Text>
        <View style={styles.actionRow}>
          <SpringPressable
            onPress={handleNext}
            style={[styles.srsBtn, { backgroundColor: c.errorContainer }]}
          >
            <Text style={[styles.labelLg, { color: c.onErrorContainer }]}>Again</Text>
            <Text style={[styles.monoSm, { color: c.onErrorContainer }]}>10m</Text>
          </SpringPressable>
          <SpringPressable
            onPress={handleNext}
            style={[
              styles.srsBtn,
              {
                backgroundColor: c.surfaceContainerLowest,
                borderColor: c.outlineVariant,
                borderWidth: 1,
              },
            ]}
          >
            <Text style={[styles.labelLg, { color: c.onSurface }]}>Good</Text>
            <Text style={[styles.monoSm, { color: c.onSurfaceVariant }]}>2d</Text>
          </SpringPressable>
          <SpringPressable
            onPress={handleNext}
            style={[styles.srsBtn, { backgroundColor: c.primary }]}
          >
            <Text style={[styles.labelLg, { color: c.onPrimary }]}>Easy</Text>
            <Text style={[styles.monoSm, { color: c.onPrimary }]}>6d</Text>
          </SpringPressable>
        </View>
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
  bodyLg: { fontSize: 17, fontWeight: '400', lineHeight: 25 },
  masteredPill: { paddingHorizontal: 12, paddingVertical: 6, borderRadius: radii.full },
  monoSm: { fontSize: 13, fontWeight: '600', fontVariant: ['tabular-nums'] },
  progressTrack: { height: 8, borderRadius: radii.full, overflow: 'hidden', width: '100%' },
  progressFill: { height: '100%', borderRadius: radii.full },
  tabBar: { flexDirection: 'row', padding: 4, borderRadius: radii.md, gap: 4 },
  tabBtn: {
    flex: 1,
    minHeight: 44,
    borderRadius: radii.sm,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
  },
  labelLg: { fontSize: 15, fontWeight: '600' },
  labelMd: { fontSize: 13, fontWeight: '600' },
  flashcard: {
    borderRadius: radii.xl,
    borderWidth: 1,
    padding: spacing.gutterLg,
    gap: spacing.gutterMd,
  },
  rowBetween: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 8 },
  posBadge: { paddingHorizontal: 10, paddingVertical: 4, borderRadius: radii.full },
  bookmarkBtn: { width: 36, height: 36, borderRadius: 18, alignItems: 'center', justifyContent: 'center' },
  wordBlock: { paddingVertical: 8, gap: 4 },
  wordTitle: { fontSize: 30, fontWeight: '700', letterSpacing: -0.3 },
  meaningBlock: { paddingTop: 16, borderTopWidth: 1, gap: spacing.gutterMd },
  gapXs: { gap: 4 },
  gapSm: { gap: 8 },
  contextBox: { padding: spacing.gutterMd, borderRadius: radii.md, gap: 4 },
  synAntRow: { flexDirection: 'row', gap: 12 },
  actionRow: { flexDirection: 'row', gap: 8 },
  srsBtn: {
    flex: 1,
    minHeight: 52,
    borderRadius: radii.md,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 8,
  },
});
