import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  ActivityIndicator,
} from 'react-native';
import { useState, useEffect, useCallback } from 'react';
import { api } from '../../src/lib/api';

interface LeaderboardEntry {
  userId: string;
  nickname: string;
  jlptLevel: string;
  weeklyXp: number;
  streakDays: number;
  isMe: boolean;
  rank: number;
}

interface LeaderboardData {
  entries: LeaderboardEntry[];
  myRank: number | null;
}

const LEVELS = ['all', 'N5', 'N4', 'N3', 'N2', 'N1'];
const LEVEL_LABELS: Record<string, string> = {
  all: '전체', N5: 'N5', N4: 'N4', N3: 'N3', N2: 'N2', N1: 'N1',
};

const RANK_EMOJI: Record<number, string> = { 1: '🥇', 2: '🥈', 3: '🥉' };

export default function RankingScreen() {
  const [selectedLevel, setSelectedLevel] = useState('all');
  const [data, setData] = useState<LeaderboardData | null>(null);
  const [loading, setLoading] = useState(true);

  const load = useCallback((level: string) => {
    setLoading(true);
    const query = level === 'all' ? '' : `?level=${level}`;
    api.get<LeaderboardData>(`/leaderboard${query}`)
      .then(setData)
      .catch(() => setData(null))
      .finally(() => setLoading(false));
  }, []);

  useEffect(() => { load(selectedLevel); }, [load, selectedLevel]);

  const handleLevelChange = (level: string) => {
    setSelectedLevel(level);
  };

  return (
    <View style={styles.container}>
      {/* 헤더 */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>주간 랭킹</Text>
        {data?.myRank && (
          <View style={styles.myRankChip}>
            <Text style={styles.myRankText}>내 순위 #{data.myRank}</Text>
          </View>
        )}
      </View>

      {/* 레벨 필터 */}
      <View style={styles.levelTabs}>
        {LEVELS.map((lv) => (
          <TouchableOpacity
            key={lv}
            style={[styles.levelTab, selectedLevel === lv && styles.levelTabActive]}
            onPress={() => handleLevelChange(lv)}
          >
            <Text style={[styles.levelTabText, selectedLevel === lv && styles.levelTabTextActive]}>
              {LEVEL_LABELS[lv]}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {loading ? (
        <View style={styles.center}>
          <ActivityIndicator size="large" color="#FF8C42" />
        </View>
      ) : !data || data.entries.length === 0 ? (
        <View style={styles.center}>
          <Text style={styles.emptyEmoji}>📊</Text>
          <Text style={styles.emptyTitle}>아직 데이터가 없어요</Text>
          <Text style={styles.emptyDesc}>이번 주에 학습하면 랭킹에 올라가요!</Text>
        </View>
      ) : (
        <FlatList
          data={data.entries}
          keyExtractor={(item) => item.userId}
          contentContainerStyle={styles.listContent}
          ListHeaderComponent={<WeekLabel />}
          renderItem={({ item }) => <RankCard entry={item} />}
        />
      )}
    </View>
  );
}

function WeekLabel() {
  const now = new Date();
  const day = now.getDay();
  const diff = day === 0 ? -6 : 1 - day;
  const monday = new Date(now);
  monday.setDate(now.getDate() + diff);
  const label = `${monday.getMonth() + 1}/${monday.getDate()} ~ 이번 주`;
  return <Text style={styles.weekLabel}>{label}</Text>;
}

function RankCard({ entry }: { entry: LeaderboardEntry }) {
  const rankEmoji = RANK_EMOJI[entry.rank];
  return (
    <View style={[styles.rankCard, entry.isMe && styles.rankCardMe]}>
      <View style={styles.rankCol}>
        {rankEmoji ? (
          <Text style={styles.rankEmoji}>{rankEmoji}</Text>
        ) : (
          <Text style={styles.rankNum}>{entry.rank}</Text>
        )}
      </View>
      <View style={styles.rankInfo}>
        <View style={styles.rankRow}>
          <Text style={[styles.rankNick, entry.isMe && styles.rankNickMe]}>
            {entry.nickname}
          </Text>
          {entry.isMe && <Text style={styles.meBadge}>나</Text>}
          <Text style={styles.levelBadge}>{entry.jlptLevel}</Text>
        </View>
        <Text style={styles.streakText}>🔥 {entry.streakDays}일 연속</Text>
      </View>
      <View style={styles.xpCol}>
        <Text style={[styles.xpValue, entry.isMe && styles.xpValueMe]}>
          {entry.weeklyXp}
        </Text>
        <Text style={styles.xpLabel}>XP</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FFF8F0', paddingTop: 56 },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center', gap: 10 },
  emptyEmoji: { fontSize: 56 },
  emptyTitle: { fontSize: 18, fontWeight: 'bold', color: '#2D2D2D' },
  emptyDesc: { fontSize: 13, color: '#888' },
  header: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
    paddingHorizontal: 20, marginBottom: 14,
  },
  headerTitle: { fontSize: 26, fontWeight: 'bold', color: '#2D2D2D' },
  myRankChip: {
    backgroundColor: '#FF8C42', borderRadius: 20,
    paddingHorizontal: 12, paddingVertical: 5,
  },
  myRankText: { fontSize: 13, fontWeight: '700', color: '#fff' },
  levelTabs: {
    flexDirection: 'row', paddingHorizontal: 16, gap: 6, marginBottom: 12,
  },
  levelTab: {
    flex: 1, paddingVertical: 7, borderRadius: 20, backgroundColor: '#F0EAE2',
    alignItems: 'center',
  },
  levelTabActive: { backgroundColor: '#FF8C42' },
  levelTabText: { fontSize: 12, fontWeight: '600', color: '#888' },
  levelTabTextActive: { color: '#fff' },
  listContent: { paddingHorizontal: 16, paddingBottom: 32 },
  weekLabel: { fontSize: 12, color: '#aaa', textAlign: 'center', marginBottom: 10 },
  rankCard: {
    flexDirection: 'row', alignItems: 'center',
    backgroundColor: '#fff', borderRadius: 16, padding: 14,
    marginBottom: 8, gap: 12,
    shadowColor: '#000', shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.06, shadowRadius: 4, elevation: 2,
  },
  rankCardMe: { borderWidth: 2, borderColor: '#FF8C42', backgroundColor: '#FFF8F0' },
  rankCol: { width: 36, alignItems: 'center' },
  rankEmoji: { fontSize: 26 },
  rankNum: { fontSize: 18, fontWeight: 'bold', color: '#999' },
  rankInfo: { flex: 1, gap: 3 },
  rankRow: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  rankNick: { fontSize: 15, fontWeight: '700', color: '#2D2D2D' },
  rankNickMe: { color: '#FF8C42' },
  meBadge: {
    backgroundColor: '#FF8C42', borderRadius: 8, paddingHorizontal: 6,
    paddingVertical: 1, fontSize: 10, fontWeight: '700', color: '#fff',
  },
  levelBadge: { fontSize: 11, color: '#888', fontWeight: '600' },
  streakText: { fontSize: 12, color: '#aaa' },
  xpCol: { alignItems: 'flex-end' },
  xpValue: { fontSize: 20, fontWeight: 'bold', color: '#2D2D2D' },
  xpValueMe: { color: '#FF8C42' },
  xpLabel: { fontSize: 10, color: '#aaa' },
});
