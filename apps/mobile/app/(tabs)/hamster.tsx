import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ActivityIndicator,
  Alert,
  ScrollView,
  Modal,
  TextInput,
  Animated,
  Easing,
  Platform,
} from 'react-native';
import { useState, useEffect, useCallback, useRef } from 'react';
import { router } from 'expo-router';
import { api } from '../../src/lib/api';
import HamsterCharacter, { type HamsterType } from '../../src/components/HamsterCharacter';
import SeedIcon from '../../src/components/SeedIcon';

import { getDisplayMood, isFedToday, type HamsterMood } from '../../src/utils/hamsterUtils';

type HamsterStage = 0 | 1 | 2 | 3 | 4 | 5;

interface HamsterData {
  id: string;
  stage: HamsterStage;
  mood: HamsterMood;
  hamsterType: HamsterType;
  name: string | null;
  lastFedAt: string | null;
  accessories: string[];
  roomTheme: string;
  user: { xp: number; coins: number; streakDays: number };
  currentStageXp: number;
  nextStageXp: number;
}

const STAGE_LABEL: Record<HamsterStage, string> = {
  0: '아기', 1: '어린이', 2: '청소년', 3: '성체', 4: '시니어', 5: '마스터',
};

const MOOD_EMOJI: Record<HamsterMood, string> = {
  happy: '😊', excited: '🤩', hungry: '😋', sad: '😢', sleepy: '😴',
};

const MOOD_LABEL: Record<HamsterMood, string> = {
  happy: '행복해요', excited: '신나요!', hungry: '배고파요', sad: '슬퍼요', sleepy: '자고 있어요 💤',
};

/* 웹에서는 useNativeDriver 미지원 */
const USE_NATIVE = Platform.OS !== 'web';

export default function HamsterScreen() {
  const [hamster, setHamster]         = useState<HamsterData | null>(null);
  const [loading, setLoading]         = useState(true);
  const [feeding, setFeeding]         = useState(false);
  const [feedingMood, setFeedingMood] = useState<HamsterMood | null>(null);

  /* 이름 편집 */
  const [nameModal, setNameModal]     = useState(false);
  const [nameInput, setNameInput]     = useState('');
  const [nameSaving, setNameSaving]   = useState(false);

  /* 당근 낙하 애니메이션 */
  const carrotY    = useRef(new Animated.Value(-40)).current;
  const carrotOp   = useRef(new Animated.Value(0)).current;
  const [showCarrot, setShowCarrot]   = useState(false);

  const load = useCallback(() => {
    setLoading(true);
    api.get<HamsterData>('/hamster')
      .then(setHamster)
      .catch(() => setHamster(null))
      .finally(() => setLoading(false));
  }, []);

  useEffect(() => { load(); }, [load]);

  /* ── 당근 낙하 트리거 ────────────────────────────────────── */
  const triggerCarrot = () => {
    carrotY.setValue(-40);
    carrotOp.setValue(1);
    setShowCarrot(true);
    Animated.parallel([
      Animated.timing(carrotY, {
        toValue: 20,
        duration: 500,
        easing: Easing.out(Easing.quad),
        useNativeDriver: USE_NATIVE,
      }),
      Animated.sequence([
        Animated.delay(300),
        Animated.timing(carrotOp, {
          toValue: 0,
          duration: 300,
          useNativeDriver: USE_NATIVE,
        }),
      ]),
    ]).start(() => setShowCarrot(false));
  };

  /* ── 먹이주기 ───────────────────────────────────────────── */
  const handleFeed = async () => {
    setFeeding(true);
    setFeedingMood('excited');
    triggerCarrot();
    try {
      await api.post('/hamster/feed', {});
      setTimeout(() => setFeedingMood(null), 1500);
      load();
      Alert.alert('🎉 냠냠!', '햄스터가 맛있게 먹었어요!');
    } catch (e: any) {
      setFeedingMood(null);
      const msg = e?.message ?? '';
      if (msg.includes('Already fed')) {
        Alert.alert('😅', '오늘은 이미 먹이를 줬어요!');
      } else {
        Alert.alert('오류', '먹이주기 실패');
      }
    } finally {
      setFeeding(false);
    }
  };

  /* ── 이름 저장 ──────────────────────────────────────────── */
  const handleSaveName = async () => {
    const trimmed = nameInput.trim();
    if (!trimmed) return;
    setNameSaving(true);
    try {
      await api.patch('/hamster/name', { name: trimmed });
      setHamster(prev => prev ? { ...prev, name: trimmed } : prev);
      setNameModal(false);
    } catch {
      Alert.alert('오류', '이름 저장에 실패했어요.');
    } finally {
      setNameSaving(false);
    }
  };



  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#FF8C42" />
      </View>
    );
  }

  if (!hamster) {
    return (
      <View style={styles.center}>
        <Text style={styles.emptyEmoji}>🐹</Text>
        <Text style={styles.emptyTitle}>햄스터를 찾을 수 없어요</Text>
        <Text style={styles.emptyDesc}>로그인 상태를 확인해주세요.</Text>
      </View>
    );
  }

  const { stage, mood, hamsterType, user, name } = hamster;
  const fedToday     = isFedToday(hamster?.lastFedAt ?? null);
  const displayMood  = feedingMood ?? getDisplayMood(mood);
  const isSleepTime  = (() => { const h = new Date().getHours(); return h >= 22 || h < 7; })();
  const xpProgress   = hamster.nextStageXp > hamster.currentStageXp
    ? ((user.xp - hamster.currentStageXp) / (hamster.nextStageXp - hamster.currentStageXp)) * 100
    : 100;

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      {/* 헤더 */}
      <View style={styles.header}>
        <TouchableOpacity
          style={styles.nameRow}
          onPress={() => { setNameInput(name ?? ''); setNameModal(true); }}
        >
          <Text style={styles.headerTitle}>{name ? `${name}의 방` : '내 햄스터'}</Text>
          <Text style={styles.editIcon}>✏️</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.storeBtn} onPress={() => router.push('/store')}>
          <Text style={styles.storeBtnText}>🏪 상점</Text>
        </TouchableOpacity>
      </View>

      {/* 수면 시간 배너 */}
      {isSleepTime && (
        <View style={styles.sleepBanner}>
          <Text style={styles.sleepBannerText}>🌙 지금은 자는 시간이에요</Text>
        </View>
      )}

      {/* 햄스터 카드 */}
      <View style={styles.hamsterCard}>
        <View style={styles.stageBadge}>
          <Text style={styles.stageLabel}>{STAGE_LABEL[stage]}</Text>
        </View>
        <View style={{ position: 'relative', alignItems: 'center' }}>
          <HamsterCharacter type={hamsterType ?? 'golden'} stage={stage} mood={displayMood} size={150} />
          {/* 당근 낙하 이펙트 */}
          {showCarrot && (
            <Animated.Text
              style={[styles.carrot, { transform: [{ translateY: carrotY }], opacity: carrotOp }]}
            >
              🥕
            </Animated.Text>
          )}
        </View>
        <View style={styles.moodRow}>
          <Text style={styles.moodEmoji}>{MOOD_EMOJI[displayMood]}</Text>
          <Text style={styles.moodLabel}>{MOOD_LABEL[displayMood]}</Text>
        </View>
      </View>

      {/* XP 진행도 */}
      <View style={styles.xpCard}>
        <View style={styles.xpHeader}>
          <Text style={styles.xpTitle}>성장 진행도</Text>
          <Text style={styles.xpValue}>{user.xp} XP</Text>
        </View>
        <View style={styles.xpBar}>
          <View style={[styles.xpFill, { width: `${Math.min(xpProgress, 100)}%` }]} />
        </View>
        {stage < 5 && (
          <Text style={styles.xpNext}>다음 단계까지 {hamster.nextStageXp - user.xp} XP 남음</Text>
        )}
        {stage === 5 && <Text style={styles.xpNext}>최고 단계 달성! 🏆</Text>}
      </View>

      {/* 스탯 */}
      <View style={styles.statsRow}>
        <View style={styles.statBox}>
          <View style={{ height: 36, justifyContent: 'center', alignItems: 'center' }}>
            <SeedIcon size={16} />
          </View>
          <Text style={styles.statValue}>{user.coins}</Text>
          <Text style={styles.statLabel}>해씨</Text>
        </View>
        <View style={styles.statBox}>
          <Text style={styles.statEmoji}>🔥</Text>
          <Text style={styles.statValue}>{user.streakDays}</Text>
          <Text style={styles.statLabel}>연속 학습</Text>
        </View>
        <View style={styles.statBox}>
          <Text style={styles.statEmoji}>⭐</Text>
          <Text style={styles.statValue}>{stage}</Text>
          <Text style={styles.statLabel}>단계</Text>
        </View>
      </View>

      {/* 먹이주기 버튼 */}
      <TouchableOpacity
        style={[styles.feedBtn, fedToday && styles.feedBtnDone]}
        onPress={handleFeed}
        disabled={fedToday || feeding}
      >
        <Text style={styles.feedBtnText}>
          {feeding ? '냠냠 중...' : fedToday ? '✅ 오늘 먹이 줌!' : '🥕 먹이 주기'}
        </Text>
      </TouchableOpacity>

      {/* 상점 바로가기 */}
      <TouchableOpacity style={styles.shopCard} onPress={() => router.push('/store')}>
        <Text style={styles.shopCardEmoji}>🏪</Text>
        <View>
          <Text style={styles.shopCardTitle}>상점 방문하기</Text>
          <Text style={styles.shopCardDesc}>해씨로 옷·소품·방 테마를 구매하세요</Text>
        </View>
        <Text style={styles.shopCardArrow}>›</Text>
      </TouchableOpacity>

      {/* 이름 편집 Modal */}
      <Modal visible={nameModal} transparent animationType="fade" onRequestClose={() => setNameModal(false)}>
        <View style={styles.modalOverlay}>
          <View style={styles.modalBox}>
            <Text style={styles.modalTitle}>🐹 햄스터 이름 짓기</Text>
            <TextInput
              style={styles.modalInput}
              value={nameInput}
              onChangeText={t => setNameInput(t.slice(0, 10))}
              placeholder="이름을 입력하세요 (최대 10자)"
              maxLength={10}
              autoFocus
            />
            <Text style={styles.modalCount}>{nameInput.length}/10</Text>
            <View style={styles.modalBtns}>
              <TouchableOpacity style={styles.modalCancel} onPress={() => setNameModal(false)}>
                <Text style={styles.modalCancelText}>취소</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[styles.modalSave, (!nameInput.trim() || nameSaving) && styles.modalSaveDisabled]}
                onPress={handleSaveName}
                disabled={!nameInput.trim() || nameSaving}
              >
                <Text style={styles.modalSaveText}>{nameSaving ? '저장 중...' : '저장'}</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container:   { flex: 1, backgroundColor: '#FFF5F0' },
  content:     { paddingHorizontal: 20, paddingTop: 60, paddingBottom: 32, gap: 20 },
  center:      { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#FFF5F0', gap: 12 },
  emptyEmoji:  { fontSize: 64 },
  emptyTitle:  { fontSize: 20, fontWeight: 'bold', color: '#2D2D2D' },
  emptyDesc:   { fontSize: 14, color: '#888' },

  header:      { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  nameRow:     { flexDirection: 'row', alignItems: 'center', gap: 8 },
  headerTitle: { fontSize: 26, fontWeight: '900', color: '#2D2D2D' },
  editIcon:    { fontSize: 18 },
  storeBtn:    { backgroundColor: '#FFF0E6', borderRadius: 24, paddingHorizontal: 16, paddingVertical: 10, borderWidth: 2, borderColor: '#FFD6A0' },
  storeBtnText:{ fontSize: 15, fontWeight: '700', color: '#FF8C42' },

  sleepBanner: { backgroundColor: '#EEF0FF', borderRadius: 16, paddingVertical: 10, paddingHorizontal: 16, alignItems: 'center' },
  sleepBannerText: { fontSize: 14, color: '#5566BB', fontWeight: '700' },

  hamsterCard: {
    backgroundColor: '#FFFFFF', borderRadius: 32, paddingHorizontal: 24, paddingVertical: 24,
    alignItems: 'center', gap: 12,
    borderWidth: 4, borderColor: '#FFE4C4',
    shadowColor: '#FFCCB6', shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.25, shadowRadius: 16, elevation: 8,
  },
  stageBadge:  { backgroundColor: '#FF8C42', borderRadius: 24, paddingHorizontal: 18, paddingVertical: 6 },
  stageLabel:  { fontSize: 14, fontWeight: '800', color: '#fff' },
  moodRow:     { flexDirection: 'row', alignItems: 'center', gap: 8 },
  moodEmoji:   { fontSize: 24 },
  moodLabel:   { fontSize: 17, fontWeight: '700', color: '#555' },

  carrot:      { position: 'absolute', top: 0, fontSize: 36, zIndex: 10 },

  xpCard:   { backgroundColor: '#fff', borderRadius: 24, padding: 20, gap: 12, shadowColor: '#FFCCB6', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.15, shadowRadius: 10, elevation: 4 },
  xpHeader: { flexDirection: 'row', justifyContent: 'space-between' },
  xpTitle:  { fontSize: 16, fontWeight: '800', color: '#333' },
  xpValue:  { fontSize: 16, fontWeight: '800', color: '#FF8C42' },
  xpBar:    { height: 12, backgroundColor: '#F0EAE2', borderRadius: 6, overflow: 'hidden' },
  xpFill:   { height: '100%', backgroundColor: '#FF8C42', borderRadius: 6 },
  xpNext:   { fontSize: 13, color: '#999', textAlign: 'right', fontWeight: '500' },

  statsRow: { flexDirection: 'row', gap: 12 },
  statBox:  {
    flex: 1, backgroundColor: '#fff', borderRadius: 20, padding: 16,
    alignItems: 'center', gap: 6,
    shadowColor: '#FFCCB6', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.15, shadowRadius: 8, elevation: 3,
  },
  statEmoji: { fontSize: 26 },
  statValue: { fontSize: 24, fontWeight: '900', color: '#2D2D2D' },
  statLabel: { fontSize: 12, color: '#888', fontWeight: '600' },

  feedBtn:      { backgroundColor: '#FF8C42', borderRadius: 24, paddingVertical: 18, alignItems: 'center', borderBottomWidth: 6, borderBottomColor: '#E66A20', shadowColor: '#FF8C42', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.3, shadowRadius: 8, elevation: 4 },
  feedBtnDone:  { backgroundColor: '#C8C0B8', borderBottomColor: '#A8A098', shadowOpacity: 0.1 },
  feedBtnText:  { fontSize: 18, fontWeight: '900', color: '#fff' },

  shopCard:      { backgroundColor: '#fff', borderRadius: 24, padding: 18, flexDirection: 'row', alignItems: 'center', gap: 14, shadowColor: '#FFCCB6', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.15, shadowRadius: 8, elevation: 3 },
  shopCardEmoji: { fontSize: 34 },
  shopCardTitle: { fontSize: 17, fontWeight: '800', color: '#2D2D2D' },
  shopCardDesc:  { fontSize: 13, color: '#888', marginTop: 3, fontWeight: '500' },
  shopCardArrow: { fontSize: 26, color: '#ccc', marginLeft: 'auto', fontWeight: '600' },

  /* Modal */
  modalOverlay:    { flex: 1, backgroundColor: 'rgba(0,0,0,0.45)', justifyContent: 'center', alignItems: 'center' },
  modalBox:        { backgroundColor: '#fff', borderRadius: 28, padding: 32, width: 320, gap: 16, shadowColor: '#FFCCB6', shadowOffset: { width: 0, height: 10 }, shadowOpacity: 0.3, shadowRadius: 20 },
  modalTitle:      { fontSize: 20, fontWeight: '900', color: '#2D2D2D', textAlign: 'center' },
  modalInput:      { borderWidth: 3, borderColor: '#FFE4C4', borderRadius: 16, padding: 14, fontSize: 17, color: '#333', backgroundColor: '#FFFBF7', fontWeight: '600' },
  modalCount:      { fontSize: 13, color: '#AAA', textAlign: 'right', marginTop: -10, fontWeight: '500' },
  modalBtns:       { flexDirection: 'row', gap: 12 },
  modalCancel:     { flex: 1, borderRadius: 16, paddingVertical: 14, alignItems: 'center', backgroundColor: '#F0EAE2' },
  modalCancelText: { fontSize: 16, fontWeight: '700', color: '#888' },
  modalSave:       { flex: 1, borderRadius: 16, paddingVertical: 14, alignItems: 'center', backgroundColor: '#FF8C42', shadowColor: '#FF8C42', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.2, shadowRadius: 4 },
  modalSaveDisabled: { backgroundColor: '#C8C0B8', shadowOpacity: 0 },
  modalSaveText:   { fontSize: 16, fontWeight: '800', color: '#fff' },
});
