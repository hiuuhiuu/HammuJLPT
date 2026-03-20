import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  ActivityIndicator,
  Animated,
  Modal,
  Pressable,
} from 'react-native';
import { useState, useEffect, useCallback, useRef } from 'react';
import { router } from 'expo-router';
import { api } from '../../src/lib/api';
import { prefetchStudyGroup } from '../../src/lib/studyCache';
import SeedIcon from '../../src/components/SeedIcon';
import HamsterCharacter, { type HamsterType } from '../../src/components/HamsterCharacter';
import { getDisplayMood, type HamsterMood } from '../../src/utils/hamsterUtils';

interface UserData {
  nickname: string;
  jlpt_level: string;
  xp: number;
  coins: number;
  streak_days: number;
}

interface TodayStats {
  dueCards: number;
  newCards: number;
  completedToday: number;
  streak: number;
}

interface Achievement {
  type: string;
  title: string;
  description: string;
  emoji: string;
  unlockedAt: string;
}

interface HamsterPreview {
  hamsterType: HamsterType;
  stage: 0 | 1 | 2 | 3 | 4 | 5;
  mood: HamsterMood;
  name: string | null;
}

const DAILY_GOAL = 20;

export default function HomeScreen() {
  const [user, setUser] = useState<UserData | null>(null);
  const [stats, setStats] = useState<TodayStats | null>(null);
  const [achievements, setAchievements] = useState<Achievement[]>([]);
  const [hamster, setHamster] = useState<HamsterPreview | null>(null);
  const [loading, setLoading] = useState(true);
  const [attendanceToast, setAttendanceToast] = useState<number | null>(null);
  const [showNotifications, setShowNotifications] = useState(false);
  const toastOpacity = useRef(new Animated.Value(0)).current;

  const showToast = useCallback((coins: number) => {
    setAttendanceToast(coins);
    Animated.sequence([
      Animated.timing(toastOpacity, { toValue: 1, duration: 300, useNativeDriver: true }),
      Animated.delay(2200),
      Animated.timing(toastOpacity, { toValue: 0, duration: 400, useNativeDriver: true }),
    ]).start(() => setAttendanceToast(null));
  }, [toastOpacity]);

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const [u, s, a, h] = await Promise.all([
        api.get<UserData>('/users/me'),
        api.get<TodayStats>('/study/today'),
        api.get<Achievement[]>('/achievements/me').catch(() => []),
        api.get<any>('/hamster').catch(() => null),
      ]);
      setUser(u);
      setStats(s);
      setAchievements(a as Achievement[]);
      if (h) {
        setHamster({
          hamsterType: h.hamsterType,
          stage: h.stage,
          mood: h.mood,
          name: h.name,
        });
      }

      // 출석 체크 — 오늘 첫 방문이면 해씨 5개 보상
      api.post<{ attended: boolean; coinsAwarded: number }>('/users/attendance', {})
        .then((res) => { if (!res.attended && res.coinsAwarded > 0) showToast(res.coinsAwarded); })
        .catch(() => {});

      // 학습 그룹 미리 fetch (지금 학습하기 딜레이 제거)
      prefetchStudyGroup(() => api.get('/cards/study-group'));
    } catch {
      // 미인증 상태 — 화면은 유지
    } finally {
      setLoading(false);
    }
  }, [showToast]);

  useEffect(() => { load(); }, [load]);

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#FF8C42" />
      </View>
    );
  }

  const completed = stats?.completedToday ?? 0;
  const completionRate = Math.min(100, Math.round((completed / DAILY_GOAL) * 100));
  const displayMood = hamster ? getDisplayMood(hamster.mood) : 'happy';

  return (
    <View style={{ flex: 1 }}>
      {/* 출석 토스트 */}
      {attendanceToast !== null && (
        <Animated.View style={[styles.toast, { opacity: toastOpacity }]}>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
            <SeedIcon size={16} />
            <Text style={styles.toastText}>출석 보상! 해씨 {attendanceToast}개 획득</Text>
          </View>
        </Animated.View>
      )}

      {/* 알림 버튼 (상단 우측 고정) */}
      <TouchableOpacity
        style={styles.bellButton}
        onPress={() => setShowNotifications(true)}
        activeOpacity={0.75}
      >
        <Text style={styles.bellIcon}>🔔</Text>
        {achievements.length > 0 && <View style={styles.bellBadge} />}
      </TouchableOpacity>

      {/* 업적 알림 모달 */}
      <Modal
        visible={showNotifications}
        transparent
        animationType="fade"
        onRequestClose={() => setShowNotifications(false)}
      >
        <Pressable style={styles.modalBackdrop} onPress={() => setShowNotifications(false)}>
          <Pressable style={styles.notifPanel} onPress={() => {}}>
            <View style={styles.notifHeader}>
              <Text style={styles.notifTitle}>🏅 최근 업적</Text>
              <TouchableOpacity onPress={() => setShowNotifications(false)}>
                <Text style={styles.notifClose}>✕</Text>
              </TouchableOpacity>
            </View>
            {achievements.length === 0 ? (
              <Text style={styles.notifEmpty}>아직 달성한 업적이 없어요.</Text>
            ) : (
              achievements.map((a) => (
                <View key={a.type} style={styles.achieveCard}>
                  <Text style={styles.achieveEmoji}>{a.emoji}</Text>
                  <View style={styles.achieveInfo}>
                    <Text style={styles.achieveTitle}>{a.title}</Text>
                    <Text style={styles.achieveDesc}>{a.description}</Text>
                  </View>
                </View>
              ))
            )}
          </Pressable>
        </Pressable>
      </Modal>

      <ScrollView style={styles.container} contentContainerStyle={styles.content}>

        {/* 햄스터 헤더 카드 */}
        <TouchableOpacity
          style={styles.hamsterHeader}
          onPress={() => router.push('/(tabs)/hamster')}
          activeOpacity={0.85}
        >
          <View style={styles.hamsterHeaderLeft}>
            <Text style={styles.greeting}>
              안녕하세요, {user?.nickname ?? '학습자'} 님!
            </Text>
            <Text style={styles.level}>JLPT {user?.jlpt_level ?? 'N5'} 목표</Text>
            <View style={styles.streakBadge}>
              <Text style={styles.streakFire}>🔥</Text>
              <Text style={styles.streakDays}>{user?.streak_days ?? 0}일 연속</Text>
            </View>
            {hamster?.name && (
              <Text style={styles.hamsterName}>{hamster.name}의 방 ›</Text>
            )}
          </View>
          {hamster && (
            <HamsterCharacter
              type={hamster.hamsterType}
              stage={hamster.stage}
              mood={displayMood}
              size={100}
              animate
            />
          )}
        </TouchableOpacity>

        {/* XP / 해씨 */}
        <View style={styles.resourceRow}>
          <ResourceChip icon="⭐" value={`${user?.xp ?? 0} XP`} color="#FF8C42" />
          <ResourceChip seed value={`${user?.coins ?? 0} 해씨`} color="#8B5E3C" />
        </View>

        {/* 오늘의 진도 */}
        <View style={styles.progressCard}>
          <View style={styles.progressHeader}>
            <Text style={styles.cardTitle}>오늘의 학습</Text>
            <Text style={styles.progressPct}>{completionRate}%</Text>
          </View>
          <View style={styles.progressBarBg}>
            <View style={[styles.progressBarFill, { width: `${completionRate}%` }]} />
          </View>
          <Text style={styles.progressSub}>
            {completed} / {DAILY_GOAL}장 완료
          </Text>
        </View>

        {/* 할 일 카드들 */}
        <View style={styles.todoRow}>
          <TodoCard label="복습" count={stats?.dueCards ?? 0} emoji="🔁" color="#FF8C42" />
          <TodoCard label="새 카드" count={stats?.newCards ?? 0} emoji="✨" color="#4CAF50" />
        </View>

        {/* 학습 시작 버튼 */}
        <TouchableOpacity
          style={styles.startButton}
          onPress={() => router.push({ pathname: '/study/session', params: { mode: 'group' } })}
        >
          <Text style={styles.startButtonText}>지금 학습하기 →</Text>
        </TouchableOpacity>

      </ScrollView>
    </View>
  );
}

function ResourceChip({ icon, value, color, seed }: { icon?: string; value: string; color: string; seed?: boolean }) {
  return (
    <View style={[styles.resourceChip, { borderColor: color }]}>
      {seed ? <SeedIcon size={13} /> : <Text style={styles.resourceIcon}>{icon}</Text>}
      <Text style={[styles.resourceValue, { color }]}>{value}</Text>
    </View>
  );
}

function TodoCard({ label, count, emoji, color }: { label: string; count: number; emoji: string; color: string }) {
  return (
    <View style={[styles.todoCard, { borderTopColor: color }]}>
      <Text style={styles.todoEmoji}>{emoji}</Text>
      <Text style={[styles.todoCount, { color }]}>{count}개</Text>
      <Text style={styles.todoLabel}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FFF8F0' },
  content: { paddingHorizontal: 20, paddingTop: 56, paddingBottom: 32, gap: 14 },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#FFF8F0' },

  // 알림 버튼
  bellButton: {
    position: 'absolute', top: 56, right: 20, zIndex: 10,
    width: 42, height: 42, borderRadius: 21,
    backgroundColor: '#fff',
    alignItems: 'center', justifyContent: 'center',
    shadowColor: '#000', shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1, shadowRadius: 6, elevation: 4,
  },
  bellIcon: { fontSize: 20 },
  bellBadge: {
    position: 'absolute', top: 8, right: 9,
    width: 8, height: 8, borderRadius: 4,
    backgroundColor: '#FF5252',
    borderWidth: 1.5, borderColor: '#fff',
  },

  // 알림 모달
  modalBackdrop: {
    flex: 1, backgroundColor: 'rgba(0,0,0,0.35)',
    justifyContent: 'flex-start', alignItems: 'flex-end',
    paddingTop: 104, paddingRight: 16,
  },
  notifPanel: {
    backgroundColor: '#fff', borderRadius: 20,
    padding: 18, width: 300,
    shadowColor: '#000', shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.15, shadowRadius: 16, elevation: 10,
  },
  notifHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 },
  notifTitle: { fontSize: 16, fontWeight: '700', color: '#2D2D2D' },
  notifClose: { fontSize: 16, color: '#aaa', paddingHorizontal: 4 },
  notifEmpty: { fontSize: 14, color: '#aaa', textAlign: 'center', paddingVertical: 12 },

  // 햄스터 헤더 카드
  hamsterHeader: {
    backgroundColor: '#fff',
    borderRadius: 24,
    paddingHorizontal: 20,
    paddingVertical: 18,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.08,
    shadowRadius: 10,
    elevation: 4,
  },
  hamsterHeaderLeft: { flex: 1, gap: 4 },
  greeting: { fontSize: 18, fontWeight: '700', color: '#2D2D2D' },
  level: { fontSize: 13, color: '#888' },
  streakBadge: { flexDirection: 'row', alignItems: 'center', gap: 4, marginTop: 6 },
  streakFire: { fontSize: 16 },
  streakDays: { fontSize: 13, fontWeight: '700', color: '#FF8C42' },
  hamsterName: { fontSize: 12, color: '#aaa', marginTop: 2 },

  resourceRow: { flexDirection: 'row', gap: 10 },
  resourceChip: { flexDirection: 'row', alignItems: 'center', gap: 6, borderWidth: 1.5, borderRadius: 20, paddingHorizontal: 14, paddingVertical: 6, backgroundColor: '#fff' },
  resourceIcon: { fontSize: 16 },
  resourceValue: { fontSize: 14, fontWeight: '700' },

  progressCard: { backgroundColor: '#fff', borderRadius: 20, padding: 20, shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.07, shadowRadius: 8, elevation: 3 },
  progressHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 },
  cardTitle: { fontSize: 16, fontWeight: '700', color: '#333' },
  progressPct: { fontSize: 20, fontWeight: 'bold', color: '#FF8C42' },
  progressBarBg: { height: 10, backgroundColor: '#F0EAE2', borderRadius: 5, overflow: 'hidden', marginBottom: 8 },
  progressBarFill: { height: '100%', backgroundColor: '#FF8C42', borderRadius: 5 },
  progressSub: { fontSize: 13, color: '#aaa' },

  todoRow: { flexDirection: 'row', gap: 10 },
  todoCard: { flex: 1, backgroundColor: '#fff', borderRadius: 16, padding: 16, alignItems: 'center', gap: 4, borderTopWidth: 4, shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.08, shadowRadius: 6, elevation: 3 },
  todoEmoji: { fontSize: 24 },
  todoCount: { fontSize: 22, fontWeight: 'bold' },
  todoLabel: { fontSize: 13, color: '#888' },

  startButton: { backgroundColor: '#FF8C42', paddingVertical: 18, borderRadius: 18, alignItems: 'center', borderBottomWidth: 5, borderBottomColor: '#C85E20' },
  startButtonText: { color: '#fff', fontSize: 17, fontWeight: 'bold' },

  achieveCard: { backgroundColor: '#FFF8F0', borderRadius: 12, padding: 12, flexDirection: 'row', alignItems: 'center', gap: 12, marginBottom: 8 },
  achieveEmoji: { fontSize: 26 },
  achieveInfo: { flex: 1 },
  achieveTitle: { fontSize: 14, fontWeight: '700', color: '#2D2D2D' },
  achieveDesc: { fontSize: 12, color: '#888', marginTop: 2 },

  toast: {
    position: 'absolute', top: 56, alignSelf: 'center', zIndex: 999,
    backgroundColor: '#2D2D2D', borderRadius: 24, paddingHorizontal: 20, paddingVertical: 12,
    shadowColor: '#000', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.2, shadowRadius: 8, elevation: 8,
  },
  toastText: { color: '#fff', fontSize: 15, fontWeight: '700' },
});
