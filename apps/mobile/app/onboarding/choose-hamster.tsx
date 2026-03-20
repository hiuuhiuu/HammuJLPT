import {
  View, Text, StyleSheet, TouchableOpacity,
  ScrollView, ActivityIndicator, Alert,
} from 'react-native';
import { useState } from 'react';
import { router } from 'expo-router';
import { api } from '../../src/lib/api';
import type { HamsterType } from '../../src/components/HamsterCharacter';
import { GoldenHamster } from '../../src/components/hamsters/GoldenHamster';
import { PandaHamster } from '../../src/components/hamsters/PandaHamster';
import { DwarfHamster } from '../../src/components/hamsters/DwarfHamster';
import { CreamHamster } from '../../src/components/hamsters/CreamHamster';
import { RoboHamster } from '../../src/components/hamsters/RoboHamster';

const OPTIONS: { type: HamsterType; name: string; trait: string; Component: React.ComponentType<any> }[] = [
  { type: 'golden', name: '골든 햄스터',   trait: '크고 통통한 볼살이 매력적',         Component: GoldenHamster },
  { type: 'panda',  name: '판다 햄스터',   trait: '흑백 패턴의 신비로운 친구',         Component: PandaHamster  },
  { type: 'dwarf',  name: '드워프 햄스터', trait: '등 줄무늬의 작고 활발한 친구',      Component: DwarfHamster  },
  { type: 'cream',  name: '크림 햄스터',   trait: '연하고 순수한 핑크귀의 미인',       Component: CreamHamster  },
  { type: 'robo',   name: '로보로프스키',  trait: '눈썹 무늬의 세계 최소 햄스터',      Component: RoboHamster   },
];

export default function ChooseHamsterScreen() {
  const [selected, setSelected] = useState<HamsterType>('golden');
  const [loading, setLoading]   = useState(false);

  const handleConfirm = async () => {
    setLoading(true);
    try {
      await api.patch('/hamster/type', { hamsterType: selected });
      router.replace('/(tabs)/home');
    } catch {
      Alert.alert('오류', '햄스터 선택에 실패했어요. 다시 시도해주세요.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        <Text style={styles.title}>나의 햄스터를 선택하세요</Text>
        <Text style={styles.subtitle}>함께 일본어를 공부할 친구를 골라주세요!</Text>

        <View style={styles.grid}>
          {OPTIONS.map(({ type, name, trait, Component }) => (
            <TouchableOpacity
              key={type}
              style={[styles.card, selected === type && styles.cardSelected]}
              onPress={() => setSelected(type)}
              activeOpacity={0.8}
            >
              <Component stage={0} mood="happy" size={88} />
              <Text style={[styles.cardName, selected === type && styles.cardNameSelected]}>{name}</Text>
              <Text style={styles.cardTrait}>{trait}</Text>
              {selected === type && <View style={styles.checkBadge}><Text style={styles.checkMark}>✓</Text></View>}
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>

      <View style={styles.footer}>
        <TouchableOpacity
          style={[styles.confirmBtn, loading && styles.confirmBtnDisabled]}
          onPress={handleConfirm}
          disabled={loading}
          activeOpacity={0.82}
        >
          {loading
            ? <ActivityIndicator color="#fff" />
            : <Text style={styles.confirmBtnText}>이 친구로 시작하기!</Text>
          }
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FFF8F0' },
  scroll:    { paddingHorizontal: 20, paddingTop: 60, paddingBottom: 20 },
  title:     { fontSize: 26, fontWeight: 'bold', color: '#2D2D2D', textAlign: 'center' },
  subtitle:  { fontSize: 14, color: '#888', textAlign: 'center', marginTop: 6, marginBottom: 24 },
  grid:      { flexDirection: 'row', flexWrap: 'wrap', gap: 12, justifyContent: 'center' },
  card: {
    width: '46%',
    backgroundColor: '#fff',
    borderRadius: 20,
    padding: 16,
    alignItems: 'center',
    gap: 6,
    borderWidth: 2.5,
    borderColor: '#F0EAE2',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 3,
  },
  cardSelected:     { borderColor: '#FF8C42', backgroundColor: '#FFF8F0' },
  cardName:         { fontSize: 14, fontWeight: '700', color: '#333', textAlign: 'center' },
  cardNameSelected: { color: '#FF8C42' },
  cardTrait:        { fontSize: 11, color: '#999', textAlign: 'center', lineHeight: 16 },
  checkBadge: {
    position: 'absolute', top: 10, right: 10,
    width: 22, height: 22, borderRadius: 11,
    backgroundColor: '#FF8C42', alignItems: 'center', justifyContent: 'center',
  },
  checkMark: { color: '#fff', fontSize: 12, fontWeight: 'bold' },
  footer: {
    padding: 20, paddingBottom: 36,
    backgroundColor: '#FFF8F0',
    borderTopWidth: 1, borderTopColor: '#F0EAE2',
  },
  confirmBtn: {
    backgroundColor: '#FF8C42',
    borderRadius: 18,
    paddingVertical: 18,
    alignItems: 'center',
    borderBottomWidth: 5,
    borderBottomColor: '#C85E20',
  },
  confirmBtnDisabled: { opacity: 0.6 },
  confirmBtnText:     { fontSize: 18, fontWeight: 'bold', color: '#fff' },
});
