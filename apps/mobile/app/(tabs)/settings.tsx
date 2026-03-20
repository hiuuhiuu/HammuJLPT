import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  TextInput,
  ScrollView,
  Alert,
  ActivityIndicator,
} from 'react-native';
import { useState, useEffect } from 'react';
import { supabase } from '../../src/lib/supabase';
import { api } from '../../src/lib/api';
import { router } from 'expo-router';

type JLPTLevel = 'N1' | 'N2' | 'N3' | 'N4' | 'N5';

interface UserData {
  email: string;
  nickname: string;
  jlpt_level: JLPTLevel;
  xp: number;
  coins: number;
}

export default function SettingsScreen() {
  const [user, setUser] = useState<UserData | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [nickname, setNickname] = useState('');
  const [jlptLevel, setJlptLevel] = useState<JLPTLevel>('N5');

  useEffect(() => {
    loadUser();
  }, []);

  const loadUser = async () => {
    try {
      const data = await api.get<UserData>('/users/me');
      setUser(data);
      setNickname(data.nickname);
      setJlptLevel(data.jlpt_level);
    } catch (e) {
      Alert.alert('오류', '사용자 정보를 불러오는데 실패했습니다.');
    } finally {
      setLoading(false);
    }
  };

  const handleSave = async () => {
    if (!nickname.trim()) {
      Alert.alert('알림', '닉네임을 입력해주세요.');
      return;
    }
    setSaving(true);
    try {
      await api.patch('/users/me', {
        nickname: nickname.trim(),
        jlptLevel: jlptLevel,
      });
      Alert.alert('성공', '설정이 저장되었습니다.');
      loadUser();
    } catch (e) {
      Alert.alert('오류', '설정 저장에 실패했습니다.');
    } finally {
      setSaving(false);
    }
  };

  const handleLogout = async () => {
    Alert.alert('로그아웃', '정말 로그아웃 하시겠습니까?', [
      { text: '취소', style: 'cancel' },
      {
        text: '확인',
        onPress: async () => {
          await supabase.auth.signOut();
          router.replace('/');
        },
      },
    ]);
  };

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#FF8C42" />
      </View>
    );
  }

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.headerTitle}>설정</Text>

      {/* 프로필 섹션 */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>내 프로필</Text>
        <View style={styles.card}>
          <Text style={styles.label}>이메일</Text>
          <Text style={styles.emailText}>{user?.email}</Text>

          <Text style={[styles.label, { marginTop: 16 }]}>닉네임</Text>
          <TextInput
            style={styles.input}
            value={nickname}
            onChangeText={setNickname}
            placeholder="닉네임을 입력하세요"
            maxLength={12}
          />
        </View>
      </View>

      {/* 자격증 목표 섹션 */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>JLPT 목표 정보</Text>
        <View style={styles.card}>
          <Text style={styles.label}>목표 급수</Text>
          <View style={styles.levelRow}>
            {(['N5', 'N4', 'N3', 'N2', 'N1'] as JLPTLevel[]).map((level) => (
              <TouchableOpacity
                key={level}
                style={[
                  styles.levelButton,
                  jlptLevel === level && styles.levelButtonActive,
                ]}
                onPress={() => setJlptLevel(level)}
              >
                <Text
                  style={[
                    styles.levelButtonText,
                    jlptLevel === level && styles.levelButtonTextActive,
                  ]}
                >
                  {level}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>
      </View>

      {/* 기타 설정 섹션 (예시) */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>앱 정보</Text>
        <View style={styles.card}>
          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>버전</Text>
            <Text style={styles.infoValue}>1.0.0</Text>
          </View>
          <View style={[styles.infoRow, { borderBottomWidth: 0 }]}>
            <Text style={styles.infoLabel}>문의하기</Text>
            <Text style={styles.infoValue}>support@hjlpt.com</Text>
          </View>
        </View>
      </View>

      {/* 하단 버튼 */}
      <View style={styles.buttonContainer}>
        <TouchableOpacity
          style={[styles.saveButton, saving && styles.buttonDisabled]}
          onPress={handleSave}
          disabled={saving}
        >
          <Text style={styles.saveButtonText}>
            {saving ? '저장 중...' : '변경 사항 저장'}
          </Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
          <Text style={styles.logoutButtonText}>로그아웃</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FFFDFB' },
  content: { paddingHorizontal: 20, paddingTop: 60, paddingBottom: 40 },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  headerTitle: { fontSize: 28, fontWeight: '900', color: '#2D2D2D', marginBottom: 24 },

  section: { marginBottom: 24 },
  sectionTitle: { fontSize: 16, fontWeight: '800', color: '#777', marginBottom: 10, marginLeft: 4 },
  card: {
    backgroundColor: '#fff',
    borderRadius: 20,
    padding: 20,
    shadowColor: '#FFCCB6',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
    borderWidth: 1,
    borderColor: '#FFF0E6',
  },

  label: { fontSize: 13, fontWeight: '700', color: '#999', marginBottom: 6 },
  emailText: { fontSize: 16, color: '#333', fontWeight: '500' },
  input: {
    backgroundColor: '#F9F9F9',
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 12,
    fontSize: 16,
    color: '#333',
    fontWeight: '600',
    borderWidth: 1,
    borderColor: '#EEE',
  },

  levelRow: { flexDirection: 'row', gap: 8, marginTop: 4 },
  levelButton: {
    flex: 1,
    height: 44,
    borderRadius: 12,
    backgroundColor: '#F5F5F5',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#EEE',
  },
  levelButtonActive: {
    backgroundColor: '#FF8C42',
    borderColor: '#FF8C42',
    shadowColor: '#FF8C42',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
  },
  levelButtonText: { fontSize: 14, fontWeight: '700', color: '#888' },
  levelButtonTextActive: { color: '#fff' },

  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#F5F5F5',
  },
  infoLabel: { fontSize: 15, color: '#444', fontWeight: '600' },
  infoValue: { fontSize: 15, color: '#999', fontWeight: '500' },

  buttonContainer: { marginTop: 12, gap: 12 },
  saveButton: {
    backgroundColor: '#FF8C42',
    borderRadius: 16,
    paddingVertical: 18,
    alignItems: 'center',
    shadowColor: '#FF8C42',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 6,
    elevation: 4,
  },
  saveButtonText: { color: '#fff', fontSize: 17, fontWeight: '800' },
  buttonDisabled: { backgroundColor: '#FFD1B3' },

  logoutButton: {
    paddingVertical: 16,
    alignItems: 'center',
  },
  logoutButtonText: { color: '#FF5A5A', fontSize: 15, fontWeight: '700' },
});
