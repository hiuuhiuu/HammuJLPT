import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Animated,
  ActivityIndicator,
  ScrollView,
} from 'react-native';
import { useState, useRef, useCallback, useEffect } from 'react';
import { router, useLocalSearchParams } from 'expo-router';
import * as Speech from 'expo-speech';
import { Audio } from 'expo-av';
import { api } from '../../src/lib/api';
import { getCachedAudioUri } from '../../src/lib/audioCache';
import { consumeStudyGroupCache } from '../../src/lib/studyCache';

type Rating = 'again' | 'hard' | 'easy';

interface CardData {
  id: string;
  word: string;
  word_type: 'kanji' | 'vocab' | 'expression';
  readings: string[];
  meanings: string[];
  examples: { sentence: string; translation: string }[];
  audio_url?: string;
  example_audio_url?: string;
}

interface DueCard {
  card: CardData;
  userCard: { status: string } | null;
  isNew: boolean;
}

interface SimilarKanji {
  id: string;
  word: string;
  meanings: string[];
  groupDescription?: string;
}

interface SessionResult {
  again: number;
  hard: number;
  easy: number;
  xpEarned: number;
}

const XP_MAP: Record<Rating, number> = { again: 0, hard: 5, easy: 15 };

const API_URL = process.env.EXPO_PUBLIC_API_URL ?? 'http://localhost:3001';

// 웹: 오디오 preload 캐시 (딜레이 제거)
const webAudioCache = new Map<string, HTMLAudioElement>();

function preloadWebAudio(uri: string) {
  if (typeof document === 'undefined' || webAudioCache.has(uri)) return;
  const audio = new (window as any).Audio(uri);
  audio.preload = 'auto';
  webAudioCache.set(uri, audio);
}

// 오디오 URL에서 재생 (사전 생성 파일 또는 TTS 프록시)
async function playAudio(url: string) {
  const uri = await getCachedAudioUri(url);
  
  if (typeof document !== 'undefined') {
    // 웹: 캐시된 Audio 우선, 없으면 새로 생성
    const audio = webAudioCache.get(uri) ?? new (window as any).Audio(uri);
    audio.currentTime = 0;
    await audio.play();
  } else {
    // 네이티브: expo-av (sound 누수 방지)
    const { sound } = await Audio.Sound.createAsync({ uri });
    try {
      await sound.playAsync();
      sound.setOnPlaybackStatusUpdate((status) => {
        if (status.isLoaded && status.didJustFinish) sound.unloadAsync();
      });
    } catch (e) {
      sound.unloadAsync();
      throw e;
    }
  }
}

function makeSpeakHandler(text: string, audioUrl?: string) {
  return (e: any) => { e.stopPropagation(); speakJapanese(text, audioUrl); };
}

// 우선순위: ① 사전 생성 audio_url → ② 백엔드 TTS 프록시 → ③ expo-speech
async function speakJapanese(text: string, audioUrl?: string) {
  try {
    const url = audioUrl ?? `${API_URL}/tts?text=${encodeURIComponent(text)}`;
    await playAudio(url);
  } catch {
    Speech.speak(text, { language: 'ja-JP', rate: 0.85 });
  }
}

export default function SessionScreen() {
  const { mode } = useLocalSearchParams<{ mode?: string }>();
  const isGroupMode = mode === 'group';

  const [cards, setCards] = useState<DueCard[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [similarKanji, setSimilarKanji] = useState<SimilarKanji[]>([]);
  const [loadingCards, setLoadingCards] = useState(true);
  const [isComplete, setIsComplete] = useState(false);
  const [sessionResult, setSessionResult] = useState<SessionResult>({
    again: 0, hard: 0, easy: 0, xpEarned: 0,
  });

  const flipAnim = useRef(new Animated.Value(0)).current;
  const similarKanjiCache = useRef(new Map<string, SimilarKanji[]>());

  // 카드 로드 + 오디오 preload
  useEffect(() => {
    const preloadedUris: string[] = [];
    const fetcher = isGroupMode
      ? () => consumeStudyGroupCache(() => api.get<DueCard[]>('/cards/study-group'))
      : () => api.get<DueCard[]>('/cards/due?limit=20');

    fetcher()
      .then((data) => {
        setCards(data);
        data.forEach(({ card }) => {
          if (card.audio_url) { preloadWebAudio(card.audio_url); preloadedUris.push(card.audio_url); }
          if (card.example_audio_url) { preloadWebAudio(card.example_audio_url); preloadedUris.push(card.example_audio_url); }
        });
      })
      .catch(() => setCards([]))
      .finally(() => setLoadingCards(false));
    return () => { preloadedUris.forEach((uri) => webAudioCache.delete(uri)); };
  }, []);

  // 유사 한자 로드 (카드 플립 시, 캐시 우선)
  useEffect(() => {
    if (!isFlipped || cards.length === 0) return;
    const cardId = cards[currentIndex]?.card?.id;
    if (!cardId) return;
    const cached = similarKanjiCache.current.get(cardId);
    if (cached) { setSimilarKanji(cached); return; }
    setSimilarKanji([]);
    api.get<SimilarKanji[]>(`/cards/${cardId}/similar`)
      .then((data) => { similarKanjiCache.current.set(cardId, data); setSimilarKanji(data); })
      .catch(() => setSimilarKanji([]));
  }, [isFlipped, currentIndex, cards]);

  const flip = useCallback(() => {
    if (isFlipped) return;
    Animated.spring(flipAnim, {
      toValue: 1,
      friction: 8,
      tension: 50,
      useNativeDriver: true,
    }).start();
    setIsFlipped(true);
  }, [isFlipped, flipAnim]);

  const handleRating = useCallback(
    async (rating: Rating) => {
      const currentCard = cards[currentIndex];
      if (currentCard) {
        api.post('/study/review', { cardId: currentCard.card.id, rating }).catch(() => {});
      }
      const xp = XP_MAP[rating];
      if (currentIndex + 1 >= cards.length) {
        setSessionResult((prev) => ({ ...prev, [rating]: prev[rating] + 1, xpEarned: prev.xpEarned + xp }));
        setIsComplete(true);
        return;
      }
      setSessionResult((prev) => ({ ...prev, [rating]: prev[rating] + 1, xpEarned: prev.xpEarned + xp }));
      setCurrentIndex((i) => i + 1);
      setIsFlipped(false);
      setSimilarKanji([]);
      flipAnim.setValue(0);
    },
    [currentIndex, flipAnim, cards],
  );

  // 로딩 중
  if (loadingCards) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#FF8C42" />
        <Text style={styles.loadingText}>카드 불러오는 중...</Text>
      </View>
    );
  }

  // 카드 없음
  if (cards.length === 0) {
    return (
      <View style={styles.center}>
        <Text style={styles.emptyEmoji}>🎉</Text>
        <Text style={styles.emptyTitle}>오늘 할 카드가 없어요!</Text>
        <Text style={styles.emptyDesc}>내일 다시 확인해보세요.</Text>
        <TouchableOpacity style={styles.doneButton} onPress={() => router.back()}>
          <Text style={styles.doneButtonText}>돌아가기</Text>
        </TouchableOpacity>
      </View>
    );
  }

  // 세션 완료 화면
  if (isComplete) {
    const total = cards.length;
    const correct = sessionResult.hard + sessionResult.easy;
    return (
      <View style={styles.container}>
        <Text style={styles.doneTitle}>학습 완료! 🎉</Text>
        <View style={styles.resultCard}>
          <Text style={styles.resultStat}>총 카드: {total}개</Text>
          <Text style={styles.resultStat}>정답률: {Math.round((correct / total) * 100)}%</Text>
          <Text style={styles.resultStat}>획득 XP: +{sessionResult.xpEarned} XP</Text>
        </View>
        <View style={styles.resultBreakdown}>
          <RatingBadge label="✕" count={sessionResult.again} color="#FF5252" />
          <RatingBadge label="△" count={sessionResult.hard} color="#FF9800" />
          <RatingBadge label="○" count={sessionResult.easy} color="#4CAF50" />
        </View>
        <TouchableOpacity style={styles.doneButton} onPress={() => router.back()}>
          <Text style={styles.doneButtonText}>홈으로 돌아가기</Text>
        </TouchableOpacity>
      </View>
    );
  }

  const current = cards[currentIndex];
  const card = current.card;
  const progress = (currentIndex / cards.length) * 100;

  const frontRotate = flipAnim.interpolate({ inputRange: [0, 1], outputRange: ['0deg', '180deg'] });
  const backRotate = flipAnim.interpolate({ inputRange: [0, 1], outputRange: ['180deg', '360deg'] });
  const frontOpacity = flipAnim.interpolate({ inputRange: [0, 0.49, 0.5, 1], outputRange: [1, 1, 0, 0] });
  const backOpacity = flipAnim.interpolate({ inputRange: [0, 0.49, 0.5, 1], outputRange: [0, 0, 1, 1] });

  return (
    <View style={styles.container}>
      {/* 헤더 */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()}>
          <Text style={styles.backBtn}>✕</Text>
        </TouchableOpacity>
        <View style={styles.headerCenter}>
          {isGroupMode
            ? <View style={styles.groupBadge}><Text style={styles.groupBadgeText}>단어 학습</Text></View>
            : current.isNew && <View style={styles.newBadge}><Text style={styles.newBadgeText}>NEW</Text></View>
          }
          <Text style={styles.progress}>{currentIndex + 1} / {cards.length}</Text>
        </View>
      </View>

      {/* 진행 바 */}
      <View style={styles.progressBar}>
        <View style={[styles.progressFill, { width: `${progress}%` }]} />
      </View>

      {/* 플래시카드 */}
      <TouchableOpacity activeOpacity={1} onPress={flip} style={styles.cardWrapper}>
        <Animated.View style={[styles.card, { transform: [{ rotateY: frontRotate }], opacity: frontOpacity }]}>
          {/* 단어 클릭 → TTS (사전 생성 오디오 우선) */}
          <TouchableOpacity onPress={makeSpeakHandler(card.word, card.audio_url)} activeOpacity={0.7}>
            <Text style={card.word_type === 'kanji' ? styles.kanjiText : styles.vocabText}>{card.word}</Text>
          </TouchableOpacity>
          <Text style={styles.tapHint}>단어 누르면 발음 · 카드 누르면 정답</Text>
        </Animated.View>

        <Animated.View style={[styles.card, styles.cardBack, { transform: [{ rotateY: backRotate }], opacity: backOpacity }]}>
          <ScrollView contentContainerStyle={styles.cardBackContent} showsVerticalScrollIndicator={false}>
            {/* 읽기 클릭 → TTS (사전 생성 오디오 우선) */}
            <TouchableOpacity onPress={makeSpeakHandler(card.readings[0], card.audio_url)} activeOpacity={0.7}>
              <Text style={styles.readingText}>{card.readings.join('、')}</Text>
            </TouchableOpacity>
            <Text style={styles.meaningText}>{card.meanings.join(', ')}</Text>
            {card.examples?.[0] && (
              <View style={styles.exampleBox}>
                {/* 예문 클릭 → TTS */}
                <TouchableOpacity onPress={makeSpeakHandler(card.examples[0].sentence, card.example_audio_url)} activeOpacity={0.7}>
                  <Text style={styles.exampleJp}>{card.examples[0].sentence}</Text>
                </TouchableOpacity>
                <Text style={styles.exampleKo}>{card.examples[0].translation}</Text>
              </View>
            )}
            {/* 유사 한자 힌트 */}
            {similarKanji.length > 0 && (
              <View style={styles.similarBox}>
                <Text style={styles.similarTitle}>⚠️ 혼동 주의</Text>
                {similarKanji.map((s) => (
                  <View key={s.id} style={styles.similarRow}>
                    <Text style={styles.similarKanji}>{s.word}</Text>
                    <Text style={styles.similarMeaning}>{(s.meanings as string[])[0]}</Text>
                  </View>
                ))}
                {similarKanji[0]?.groupDescription && (
                  <Text style={styles.similarDesc}>{similarKanji[0].groupDescription}</Text>
                )}
              </View>
            )}
          </ScrollView>
        </Animated.View>
      </TouchableOpacity>

      {/* 평가 버튼 3개 */}
      {isFlipped && (
        <View style={styles.ratingRow}>
          <RatingButton icon="✕" label="틀림" colorKey="again" onPress={() => handleRating('again')} />
          <RatingButton icon="△" label="어려움" colorKey="hard" onPress={() => handleRating('hard')} />
          <RatingButton icon="○" label="맞음" colorKey="easy" onPress={() => handleRating('easy')} />
        </View>
      )}
    </View>
  );
}

type RatingKey = 'again' | 'hard' | 'easy';

const RATING_COLORS: Record<RatingKey, { bg: string; border: string }> = {
  again: { bg: '#FF5252', border: '#B33939' },
  hard:  { bg: '#FF9800', border: '#B36200' },
  easy:  { bg: '#4CAF50', border: '#2E7D32' },
};

function RatingButton({ icon, label, colorKey, onPress }: { icon: string; label: string; colorKey: RatingKey; onPress: () => void }) {
  const { bg, border } = RATING_COLORS[colorKey];
  return (
    <TouchableOpacity style={styles.ratingBtn_outer} onPress={onPress} activeOpacity={0.82}>
      <View style={[styles.ratingBtn_base, { backgroundColor: bg, borderColor: border }]}>
        <Text style={styles.ratingBtnIcon}>{icon}</Text>
        <Text style={styles.ratingBtnLabel}>{label}</Text>
      </View>
    </TouchableOpacity>
  );
}

function RatingBadge({ label, count, color }: { label: string; count: number; color: string }) {
  return (
    <View style={[styles.badge, { borderColor: color }]}>
      <Text style={[styles.badgeLabel, { color }]}>{label}</Text>
      <Text style={styles.badgeCount}>{count}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FFF8F0', paddingHorizontal: 20, paddingTop: 56 },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#FFF8F0', gap: 12 },
  loadingText: { fontSize: 15, color: '#888' },
  emptyEmoji: { fontSize: 64 },
  emptyTitle: { fontSize: 22, fontWeight: 'bold', color: '#2D2D2D' },
  emptyDesc: { fontSize: 15, color: '#888' },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 },
  headerCenter: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  backBtn: { fontSize: 20, color: '#888' },
  progress: { fontSize: 16, fontWeight: '600', color: '#555' },
  newBadge: { backgroundColor: '#4CAF50', borderRadius: 8, paddingHorizontal: 6, paddingVertical: 2 },
  newBadgeText: { fontSize: 10, fontWeight: 'bold', color: '#fff' },
  groupBadge: { backgroundColor: '#FF8C42', borderRadius: 8, paddingHorizontal: 8, paddingVertical: 2 },
  groupBadgeText: { fontSize: 10, fontWeight: 'bold', color: '#fff' },
  progressBar: { height: 10, backgroundColor: '#E8E0D8', borderRadius: 5, marginBottom: 24, overflow: 'hidden' },
  progressFill: { height: '100%', backgroundColor: '#FF8C42', borderRadius: 3 },
  cardWrapper: { flex: 1, maxHeight: 420, marginBottom: 20 },
  card: {
    position: 'absolute', width: '100%', height: 380,
    backgroundColor: '#fff', borderRadius: 24,
    justifyContent: 'center', alignItems: 'center', padding: 20,
    shadowColor: '#000', shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1, shadowRadius: 12, elevation: 6,
  },
  cardBack: { backgroundColor: '#FFF3E8' },
  cardBackContent: { alignItems: 'center', paddingVertical: 8, gap: 12 },
  kanjiText: { fontSize: 96, fontWeight: 'bold', color: '#2D2D2D', marginBottom: 8 },
  vocabText: { fontSize: 42, fontWeight: 'bold', color: '#2D2D2D', marginBottom: 8, textAlign: 'center' },
  tapHint: { fontSize: 12, color: '#bbb', marginTop: 4 },
  readingText: { fontSize: 26, color: '#FF8C42', fontWeight: '600', textDecorationLine: 'underline', textDecorationStyle: 'dotted' },
  meaningText: { fontSize: 20, color: '#333', fontWeight: '500' },
  exampleBox: { backgroundColor: '#fff', borderRadius: 12, padding: 12, width: '100%', alignItems: 'center' },
  exampleJp: { fontSize: 14, color: '#444', marginBottom: 4, textDecorationLine: 'underline', textDecorationStyle: 'dotted' },
  exampleKo: { fontSize: 12, color: '#888' },
  similarBox: {
    width: '100%', backgroundColor: '#FFF0D8',
    borderRadius: 12, padding: 12,
    borderWidth: 1, borderColor: '#FFD6A0',
  },
  similarTitle: { fontSize: 12, fontWeight: '700', color: '#FF8C42', marginBottom: 8 },
  similarRow: { flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 4 },
  similarKanji: { fontSize: 22, fontWeight: 'bold', color: '#E65C00', width: 32 },
  similarMeaning: { fontSize: 14, color: '#555' },
  similarDesc: { fontSize: 11, color: '#888', marginTop: 6, lineHeight: 16 },
  ratingRow: { flexDirection: 'row', gap: 12, paddingBottom: 32 },
  ratingBtn_outer: { flex: 1 },
  ratingBtn_base: { flex: 1, paddingVertical: 16, borderRadius: 20, alignItems: 'center', borderWidth: 2, borderBottomWidth: 5 },
  ratingBtnIcon: { fontSize: 28, fontWeight: 'bold', lineHeight: 34, color: '#fff' },
  ratingBtnLabel: { fontSize: 11, fontWeight: '700', marginTop: 2, color: '#fff' },
  doneTitle: { fontSize: 36, fontWeight: 'bold', textAlign: 'center', marginBottom: 32, marginTop: 40 },
  resultCard: {
    backgroundColor: '#fff', borderRadius: 20, padding: 24, marginBottom: 20, gap: 8,
    shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.08, shadowRadius: 8, elevation: 3,
  },
  resultStat: { fontSize: 18, color: '#333' },
  resultBreakdown: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 32, gap: 8 },
  badge: { flex: 1, borderWidth: 2, borderRadius: 12, padding: 10, alignItems: 'center', backgroundColor: '#fff' },
  badgeLabel: { fontSize: 18, fontWeight: '700' },
  badgeCount: { fontSize: 22, fontWeight: 'bold', color: '#333' },
  doneButton: { backgroundColor: '#FF8C42', paddingVertical: 16, borderRadius: 16, alignItems: 'center' },
  doneButtonText: { color: '#fff', fontSize: 16, fontWeight: 'bold' },
});
