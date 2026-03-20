import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  TextInput,
  ActivityIndicator,
} from 'react-native';
import { useState, useEffect, useMemo } from 'react';
import { router, useLocalSearchParams } from 'expo-router';
import * as Speech from 'expo-speech';
import { Audio } from 'expo-av';
import { api } from '../../src/lib/api';
import { getCachedAudioUri } from '../../src/lib/audioCache';

interface Card {
  id: string;
  word: string;
  readings: string[];
  meanings: string[];
  cert_level: string;
  audio_url?: string;
}

const LEVELS = ['N5', 'N4', 'N3', 'N2', 'N1'] as const;

export default function VocabListScreen() {
  const params = useLocalSearchParams<{ initialLevel?: string }>();
  const [level, setLevel] = useState(params.initialLevel || 'N5');
  const [cards, setCards] = useState<Card[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');

  useEffect(() => {
    loadCards();
  }, [level]);

  const loadCards = async () => {
    setLoading(true);
    try {
      const data = await api.get<Card[]>(`/cards?level=${level}`);
      setCards(data);
    } catch {
      setCards([]);
    } finally {
      setLoading(false);
    }
  };

  const filteredCards = useMemo(() => {
    if (!search) return cards;
    const s = search.toLowerCase();
    return cards.filter(
      (c) =>
        c.word.toLowerCase().includes(s) ||
        c.readings.some((r) => r.toLowerCase().includes(s)) ||
        c.meanings.some((m) => m.toLowerCase().includes(s))
    );
  }, [cards, search]);

  const playTTS = async (text: string, audioUrl?: string) => {
    try {
      if (audioUrl) {
        const uri = await getCachedAudioUri(audioUrl);
        if (typeof document !== 'undefined') {
          const audio = new (window as any).Audio(uri);
          await audio.play();
        } else {
          const { sound } = await Audio.Sound.createAsync({ uri });
          await sound.playAsync();
          sound.setOnPlaybackStatusUpdate((status: any) => {
            if (status.isLoaded && status.didJustFinish) sound.unloadAsync();
          });
        }
      } else {
        Speech.speak(text, { language: 'ja-JP', rate: 0.85 });
      }
    } catch {
      Speech.speak(text, { language: 'ja-JP', rate: 0.85 });
    }
  };

  const renderItem = ({ item }: { item: Card }) => (
    <View style={styles.card}>
      <View style={styles.cardMain}>
        <View style={styles.wordRow}>
          <Text style={styles.word}>{item.word}</Text>
          <TouchableOpacity onPress={() => playTTS(item.word, item.audio_url)} style={styles.ttsBtn}>
            <Text style={styles.ttsEmoji}>🔊</Text>
          </TouchableOpacity>
        </View>
        <Text style={styles.reading}>{item.readings.join(', ')}</Text>
        <Text style={styles.meaning}>{item.meanings.join(', ')}</Text>
      </View>
      <View style={styles.levelTag}>
        <Text style={styles.levelTagText}>{item.cert_level}</Text>
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      {/* 헤더 */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
          <Text style={styles.backBtnText}>‹</Text>
        </TouchableOpacity>
        <Text style={styles.title}>JLPT 단어장</Text>
      </View>

      {/* 레벨 탭 */}
      <View style={styles.tabs}>
        {LEVELS.map((l) => (
          <TouchableOpacity
            key={l}
            style={[styles.tab, level === l && styles.activeTab]}
            onPress={() => setLevel(l)}
          >
            <Text style={[styles.tabText, level === l && styles.activeTabText]}>{l}</Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* 검색 바 */}
      <View style={styles.searchBar}>
        <Text style={styles.searchIcon}>🔍</Text>
        <TextInput
          style={styles.searchInput}
          placeholder="단어, 읽기, 뜻 검색..."
          value={search}
          onChangeText={setSearch}
          placeholderTextColor="#999"
        />
        {search ? (
          <TouchableOpacity onPress={() => setSearch('')}>
            <Text style={styles.clearBtn}>✕</Text>
          </TouchableOpacity>
        ) : null}
      </View>

      {loading ? (
        <ActivityIndicator size="large" color="#FF8C42" style={styles.loader} />
      ) : (
        <FlatList
          data={filteredCards}
          keyExtractor={(item) => item.id}
          renderItem={renderItem}
          contentContainerStyle={styles.listContent}
          ListEmptyComponent={
            <View style={styles.empty}>
              <Text style={styles.emptyText}>단어가 없습니다.</Text>
            </View>
          }
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FFF8F0' },
  header: { 
    paddingTop: 60, paddingHorizontal: 20, paddingBottom: 16, 
    flexDirection: 'row', alignItems: 'center', gap: 12 
  },
  backBtn: { width: 40, height: 40, justifyContent: 'center' },
  backBtnText: { fontSize: 32, color: '#FF8C42' },
  title: { fontSize: 22, fontWeight: 'bold', color: '#2D2D2D' },
  tabs: { 
    flexDirection: 'row', paddingHorizontal: 20, marginBottom: 16, gap: 8 
  },
  tab: { 
    flex: 1, paddingVertical: 10, borderRadius: 12, backgroundColor: '#fff', 
    alignItems: 'center', borderWidth: 1, borderColor: '#EEE' 
  },
  activeTab: { backgroundColor: '#FF8C42', borderColor: '#FF8C42' },
  tabText: { fontSize: 14, fontWeight: '600', color: '#888' },
  activeTabText: { color: '#fff' },
  searchBar: { 
    marginHorizontal: 20, flexDirection: 'row', alignItems: 'center', 
    backgroundColor: '#fff', borderRadius: 12, paddingHorizontal: 12, 
    height: 48, marginBottom: 16, borderWidth: 1, borderColor: '#EEE' 
  },
  searchIcon: { fontSize: 16, marginRight: 8 },
  searchInput: { flex: 1, fontSize: 15, color: '#333' },
  clearBtn: { fontSize: 16, color: '#ccc', padding: 4 },
  loader: { marginTop: 40 },
  listContent: { paddingHorizontal: 20, paddingBottom: 40, gap: 12 },
  card: { 
    backgroundColor: '#fff', borderRadius: 16, padding: 16, 
    flexDirection: 'row', justifyContent: 'space-between', 
    shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, 
    shadowOpacity: 0.05, shadowRadius: 8, elevation: 2 
  },
  cardMain: { flex: 1, gap: 4 },
  wordRow: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  word: { fontSize: 20, fontWeight: 'bold', color: '#2D2D2D' },
  ttsBtn: { padding: 4 },
  ttsEmoji: { fontSize: 16 },
  reading: { fontSize: 14, color: '#FF8C42', fontWeight: '600' },
  meaning: { fontSize: 15, color: '#555' },
  levelTag: { 
    backgroundColor: '#FFF0E0', height: 24, paddingHorizontal: 8, 
    borderRadius: 6, justifyContent: 'center' 
  },
  levelTagText: { fontSize: 11, fontWeight: 'bold', color: '#FF8C42' },
  empty: { marginTop: 80, alignItems: 'center' },
  emptyText: { fontSize: 15, color: '#aaa' },
});
