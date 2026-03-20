import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ActivityIndicator,
  Alert,
  SectionList,
} from 'react-native';
import { useState, useEffect, useCallback } from 'react';
import { api } from '../../src/lib/api';
import SeedIcon from '../../src/components/SeedIcon';

interface StoreItem {
  id: string;
  name: string;
  description: string;
  category: 'outfit' | 'accessory' | 'room_theme';
  price_coins: number;
  image_key: string;
  owned: boolean;
}

interface StoreData {
  coins: number;
  items: StoreItem[];
}

const CATEGORY_LABELS: Record<string, string> = {
  outfit: '👗 의상',
  accessory: '🎀 소품',
  room_theme: '🏠 방 테마',
};

const ITEM_EMOJI: Record<string, string> = {
  outfit_default: '👕',
  outfit_crown: '👑',
  outfit_samurai: '⚔️',
  outfit_scholar: '🎓',
  acc_glasses_round: '👓',
  acc_ribbon_red: '🎀',
  acc_scarf_stripe: '🧣',
  acc_hairpin_sakura: '🌸',
  acc_wand_star: '⭐',
  room_default: '🏠',
  room_japanese: '🏯',
  room_library: '📚',
  room_sakura_garden: '🌸',
};

export default function StoreScreen() {
  const [data, setData] = useState<StoreData | null>(null);
  const [loading, setLoading] = useState(true);
  const [buying, setBuying] = useState<string | null>(null);

  const load = useCallback(() => {
    setLoading(true);
    api.get<StoreData>('/store')
      .then(setData)
      .catch(() => setData(null))
      .finally(() => setLoading(false));
  }, []);

  useEffect(() => { load(); }, [load]);

  const handleBuy = async (item: StoreItem) => {
    if (item.owned) return;
    if (!data || data.coins < item.price_coins) {
      Alert.alert('해씨 부족', `해씨가 ${item.price_coins - (data?.coins ?? 0)}개 부족해요!`);
      return;
    }

    Alert.alert(
      `${item.name} 구매`,
      `해씨 ${item.price_coins}개로 구매하시겠어요?`,
      [
        { text: '취소', style: 'cancel' },
        {
          text: '구매',
          onPress: async () => {
            setBuying(item.id);
            try {
              await api.post(`/store/${item.id}/buy`, {});
              Alert.alert('🎉', `${item.name}을(를) 구매했어요!`);
              load();
            } catch (e: any) {
              Alert.alert('오류', e?.message ?? '구매 실패');
            } finally {
              setBuying(null);
            }
          },
        },
      ],
    );
  };

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#FF8C42" />
      </View>
    );
  }

  if (!data) {
    return (
      <View style={styles.center}>
        <Text style={styles.emptyEmoji}>🏪</Text>
        <Text style={styles.emptyTitle}>상점을 불러올 수 없어요</Text>
      </View>
    );
  }

  const categories = ['outfit', 'accessory', 'room_theme'];
  const sections = categories
    .map((cat) => ({
      title: cat,
      data: data.items.filter((i) => i.category === cat),
    }))
    .filter((s) => s.data.length > 0);

  return (
    <View style={styles.container}>
      {/* 헤더 */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>상점</Text>
        <View style={styles.coinChip}>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
            <SeedIcon size={12} />
            <Text style={styles.coinText}>{data.coins} 해씨</Text>
          </View>
        </View>
      </View>

      <SectionList
        sections={sections}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContent}
        renderSectionHeader={({ section }) => (
          <Text style={styles.sectionTitle}>{CATEGORY_LABELS[section.title]}</Text>
        )}
        renderItem={({ item }) => (
          <ItemCard
            item={item}
            onBuy={() => handleBuy(item)}
            isBuying={buying === item.id}
          />
        )}
        stickySectionHeadersEnabled={false}
      />
    </View>
  );
}

function ItemCard({
  item,
  onBuy,
  isBuying,
}: {
  item: StoreItem;
  onBuy: () => void;
  isBuying: boolean;
}) {
  return (
    <View style={styles.itemCard}>
      <View style={styles.itemEmojiBox}>
        <Text style={styles.itemEmoji}>{ITEM_EMOJI[item.image_key] ?? '📦'}</Text>
      </View>
      <View style={styles.itemInfo}>
        <Text style={styles.itemName}>{item.name}</Text>
        <Text style={styles.itemDesc}>{item.description}</Text>
        <View style={styles.itemBottom}>
          {item.price_coins === 0 ? (
            <Text style={styles.freeLabel}>무료</Text>
          ) : (
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 4 }}>
                <SeedIcon size={10} />
                <Text style={styles.priceLabel}>{item.price_coins}</Text>
              </View>
          )}
        </View>
      </View>
      <TouchableOpacity
        style={[
          styles.buyBtn,
          item.owned && styles.buyBtnOwned,
          item.price_coins === 0 && !item.owned && styles.buyBtnFree,
        ]}
        onPress={onBuy}
        disabled={item.owned || isBuying}
      >
        <Text style={[styles.buyBtnText, item.owned && styles.buyBtnTextOwned]}>
          {isBuying ? '...' : item.owned ? '보유' : '구매'}
        </Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FFF8F0', paddingTop: 56 },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#FFF8F0', gap: 12 },
  emptyEmoji: { fontSize: 64 },
  emptyTitle: { fontSize: 20, fontWeight: 'bold', color: '#2D2D2D' },
  header: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
    paddingHorizontal: 20, marginBottom: 16,
  },

  headerTitle: { fontSize: 22, fontWeight: 'bold', color: '#2D2D2D' },
  coinChip: { backgroundColor: '#FFF3E8', borderRadius: 20, paddingHorizontal: 14, paddingVertical: 6, borderWidth: 1, borderColor: '#FFD6A0' },
  coinText: { fontSize: 14, fontWeight: '700', color: '#FF8C42' },
  listContent: { paddingHorizontal: 20, paddingBottom: 32 },
  sectionTitle: { fontSize: 16, fontWeight: '700', color: '#333', marginTop: 16, marginBottom: 10 },
  itemCard: {
    backgroundColor: '#fff', borderRadius: 16, padding: 14,
    flexDirection: 'row', alignItems: 'center', gap: 12, marginBottom: 10,
    shadowColor: '#000', shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.06, shadowRadius: 4, elevation: 2,
  },
  itemEmojiBox: {
    width: 56, height: 56, backgroundColor: '#FFF8F0',
    borderRadius: 14, alignItems: 'center', justifyContent: 'center',
  },
  itemEmoji: { fontSize: 30 },
  itemInfo: { flex: 1, gap: 2 },
  itemName: { fontSize: 15, fontWeight: '700', color: '#2D2D2D' },
  itemDesc: { fontSize: 12, color: '#888' },
  itemBottom: { flexDirection: 'row', alignItems: 'center', marginTop: 4 },
  priceLabel: { fontSize: 13, fontWeight: '600', color: '#FF8C42' },
  freeLabel: { fontSize: 13, fontWeight: '600', color: '#4CAF50' },
  buyBtn: {
    backgroundColor: '#FF8C42', borderRadius: 12,
    paddingHorizontal: 16, paddingVertical: 8,
  },
  buyBtnOwned: { backgroundColor: '#E8E0D8' },
  buyBtnFree: { backgroundColor: '#4CAF50' },
  buyBtnText: { fontSize: 13, fontWeight: '700', color: '#fff' },
  buyBtnTextOwned: { color: '#999' },
});
