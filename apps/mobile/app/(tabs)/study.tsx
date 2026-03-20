import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
} from 'react-native';
import { useState, useEffect, useCallback } from 'react';
import { router } from 'expo-router';
import { api } from '../../src/lib/api';

interface TodayStats {
  dueCards: number;
  newCards: number;
  completedToday: number;
  streak: number;
}

export default function StudyScreen() {
  const [stats, setStats] = useState<TodayStats>({ dueCards: 0, newCards: 0, completedToday: 0, streak: 0 });

  const load = useCallback(() => {
    api.get<TodayStats>('/study/today')
      .then(setStats)
      .catch(() => {});
  }, []);

  useEffect(() => { load(); }, [load]);

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.title}>학습</Text>

      {/* 오늘의 할일 카드 */}
      <View style={styles.summaryCard}>
        <View style={styles.statRow}>
          <StatItem label="복습" value={stats.dueCards} unit="개" color="#FF8C42" />
          <View style={styles.divider} />
          <StatItem label="새 카드" value={stats.newCards} unit="개" color="#4CAF50" />
          <View style={styles.divider} />
          <StatItem label="스트릭" value={stats.streak} unit="일" color="#2196F3" />
        </View>
      </View>

      {/* 학습 시작 버튼 */}
      <TouchableOpacity
        style={styles.startButton}
        onPress={() => router.push('/study/session')}
      >
        <Text style={styles.startButtonText}>학습 시작 🚀</Text>
      </TouchableOpacity>

      {/* 학습 모드 선택 */}
      <Text style={styles.sectionTitle}>학습 모드</Text>
      <ModeCard
        emoji="🃏"
        title="플래시카드"
        desc="한자 → 읽기/뜻 맞추기"
        onPress={() => router.push('/study/session')}
      />
      <ModeCard
        emoji="🔍"
        title="유사 한자 구별"
        desc="헷갈리는 한자 비교 테스트"
        onPress={() => router.push('/study/confusion')}
      />
      <ModeCard
        emoji="📚"
        title="JLPT 단어장"
        desc="급수별 전체 단어 목록 보기"
        onPress={() => router.push('/vocab')}
      />
    </ScrollView>
  );
}

function StatItem({ label, value, unit, color }: { label: string; value: number; unit: string; color: string }) {
  return (
    <View style={styles.statItem}>
      <Text style={[styles.statValue, { color }]}>{value}</Text>
      <Text style={styles.statUnit}>{unit}</Text>
      <Text style={styles.statLabel}>{label}</Text>
    </View>
  );
}

function ModeCard({
  emoji, title, desc, onPress, disabled, badge,
}: {
  emoji: string; title: string; desc: string; onPress: () => void; disabled?: boolean; badge?: string;
}) {
  return (
    <TouchableOpacity
      style={[styles.modeCard, disabled && styles.modeCardDisabled]}
      onPress={onPress}
      disabled={disabled}
    >
      <Text style={styles.modeEmoji}>{emoji}</Text>
      <View style={styles.modeText}>
        <Text style={styles.modeTitle}>{title}</Text>
        <Text style={styles.modeDesc}>{desc}</Text>
      </View>
      {badge ? (
        <View style={styles.modeBadge}>
          <Text style={styles.modeBadgeText}>{badge}</Text>
        </View>
      ) : (
        <Text style={styles.modeArrow}>›</Text>
      )}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FFF8F0' },
  content: { paddingHorizontal: 20, paddingTop: 60, paddingBottom: 32 },
  title: { fontSize: 28, fontWeight: 'bold', marginBottom: 20, color: '#2D2D2D' },
  summaryCard: { backgroundColor: '#fff', borderRadius: 20, padding: 20, marginBottom: 16, shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.08, shadowRadius: 8, elevation: 3 },
  statRow: { flexDirection: 'row', justifyContent: 'space-around', alignItems: 'center' },
  statItem: { alignItems: 'center', gap: 2 },
  statValue: { fontSize: 32, fontWeight: 'bold' },
  statUnit: { fontSize: 14, color: '#888' },
  statLabel: { fontSize: 12, color: '#aaa' },
  divider: { width: 1, height: 48, backgroundColor: '#F0EAE2' },
  startButton: { backgroundColor: '#FF8C42', paddingVertical: 18, borderRadius: 18, alignItems: 'center', marginBottom: 28, shadowColor: '#FF8C42', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.3, shadowRadius: 8, elevation: 4 },
  startButtonText: { color: '#fff', fontSize: 18, fontWeight: 'bold' },
  sectionTitle: { fontSize: 18, fontWeight: '700', color: '#333', marginBottom: 12 },
  modeCard: { backgroundColor: '#fff', borderRadius: 16, padding: 18, flexDirection: 'row', alignItems: 'center', marginBottom: 10, gap: 14, shadowColor: '#000', shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.06, shadowRadius: 4, elevation: 2 },
  modeCardDisabled: { opacity: 0.5 },
  modeEmoji: { fontSize: 28 },
  modeText: { flex: 1 },
  modeTitle: { fontSize: 16, fontWeight: '600', color: '#2D2D2D' },
  modeDesc: { fontSize: 13, color: '#888', marginTop: 2 },
  modeArrow: { fontSize: 24, color: '#ccc' },
  modeBadge: { backgroundColor: '#F0EAE2', paddingHorizontal: 8, paddingVertical: 4, borderRadius: 8 },
  modeBadgeText: { fontSize: 11, color: '#888', fontWeight: '600' },
});
