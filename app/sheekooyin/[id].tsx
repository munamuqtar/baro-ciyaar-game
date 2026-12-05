import { useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import { StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import ScreenHeader from '@/components/ScreenHeader';
import StoryQuestions from '@/components/stories/StoryQuestions';
import StoryReader from '@/components/stories/StoryReader';
import { findStory, stories } from '@/data/stories';
import { colors } from '@/theme';

// One story: read it (page by page), then answer a few picture questions.
// Works for any story in data/stories — no changes needed here for new ones.
export default function StoryScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const story = findStory(id) ?? stories[0];
  const [part, setPart] = useState<'read' | 'questions'>('read');

  if (part === 'questions') return <StoryQuestions story={story} />;

  return (
    <SafeAreaView style={styles.screen}>
      <ScreenHeader title={story.title} />
      <StoryReader story={story} onFinished={() => setPart('questions')} />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background },
});
