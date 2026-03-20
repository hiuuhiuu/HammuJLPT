import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  TextInput,
  Alert,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
} from 'react-native';
import { useState } from 'react';
import { router } from 'expo-router';
import { supabase } from '../../src/lib/supabase';
import { api } from '../../src/lib/api';

const JLPT_LEVELS = ['N5', 'N4', 'N3', 'N2', 'N1'] as const;
type JlptLevel = (typeof JLPT_LEVELS)[number];

export default function RegisterScreen() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [nickname, setNickname] = useState('');
  const [jlptLevel, setJlptLevel] = useState<JlptLevel>('N5');
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const handleRegister = async () => {
    setErrorMsg('');
    if (!email || !password || !nickname) {
      Alert.alert('오류', '모든 항목을 입력해주세요.');
      return;
    }
    if (password.length < 6) {
      Alert.alert('오류', '비밀번호는 6자 이상이어야 합니다.');
      return;
    }
    setLoading(true);
    try {
      // 1. Supabase Auth 회원가입
      const { data, error } = await supabase.auth.signUp({ email, password });
      if (error) throw error;

      if (!data.session) {
        Alert.alert('이메일 인증', '이메일을 확인하고 인증 링크를 클릭해주세요.');
        setLoading(false);
        return;
      }

      // 2. 백엔드 users 테이블에 유저 생성
      await api.post('/users/init', { nickname, jlptLevel });
      // 햄스터 선택 온보딩으로 이동
      router.replace('/onboarding/choose-hamster');
    } catch (e: any) {
      const msg = e.message ?? '알 수 없는 오류';
      setErrorMsg(msg);
      Alert.alert('가입 실패', msg);
    }
    setLoading(false);
  };

  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ScrollView
        contentContainerStyle={styles.container}
        keyboardShouldPersistTaps="handled"
      >
        <Text style={styles.title}>회원가입</Text>

        <TextInput
          style={styles.input}
          placeholder="이메일"
          placeholderTextColor="#bbb"
          value={email}
          onChangeText={setEmail}
          keyboardType="email-address"
          autoCapitalize="none"
        />
        <TextInput
          style={styles.input}
          placeholder="비밀번호 (6자 이상)"
          placeholderTextColor="#bbb"
          value={password}
          onChangeText={setPassword}
          secureTextEntry
        />
        <TextInput
          style={styles.input}
          placeholder="닉네임"
          placeholderTextColor="#bbb"
          value={nickname}
          onChangeText={setNickname}
          maxLength={20}
        />

        <Text style={styles.label}>목표 JLPT 레벨</Text>
        <View style={styles.levelRow}>
          {JLPT_LEVELS.map((level) => (
            <TouchableOpacity
              key={level}
              style={[styles.levelBtn, jlptLevel === level && styles.levelBtnActive]}
              onPress={() => setJlptLevel(level)}
            >
              <Text style={[styles.levelBtnText, jlptLevel === level && styles.levelBtnTextActive]}>
                {level}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {errorMsg ? (
          <Text style={styles.errorText}>{errorMsg}</Text>
        ) : null}

        <TouchableOpacity
          style={[styles.button, loading && styles.buttonDisabled]}
          onPress={handleRegister}
          disabled={loading}
        >
          <Text style={styles.buttonText}>{loading ? '가입 중...' : '가입하기'}</Text>
        </TouchableOpacity>

        <TouchableOpacity onPress={() => router.back()}>
          <Text style={styles.link}>이미 계정이 있으신가요? 로그인</Text>
        </TouchableOpacity>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
    backgroundColor: '#FFF8F0',
  },
  title: { fontSize: 28, fontWeight: 'bold', marginBottom: 28, color: '#2D2D2D' },
  input: {
    width: '100%',
    backgroundColor: '#fff',
    borderRadius: 14,
    paddingHorizontal: 16,
    paddingVertical: 14,
    fontSize: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#F0EAE2',
    color: '#333',
  },
  label: { alignSelf: 'flex-start', fontSize: 14, fontWeight: '600', color: '#555', marginBottom: 8 },
  levelRow: { flexDirection: 'row', gap: 8, marginBottom: 20, width: '100%' },
  levelBtn: {
    flex: 1,
    paddingVertical: 10,
    borderRadius: 12,
    borderWidth: 1.5,
    borderColor: '#F0EAE2',
    alignItems: 'center',
    backgroundColor: '#fff',
  },
  levelBtnActive: { borderColor: '#FF8C42', backgroundColor: '#FFF3E8' },
  levelBtnText: { fontSize: 14, fontWeight: '600', color: '#aaa' },
  levelBtnTextActive: { color: '#FF8C42' },
  button: {
    backgroundColor: '#FF8C42',
    paddingVertical: 16,
    borderRadius: 16,
    marginBottom: 16,
    width: '100%',
    alignItems: 'center',
  },
  buttonDisabled: { opacity: 0.6 },
  buttonText: { color: '#fff', fontSize: 18, fontWeight: 'bold' },
  link: { color: '#FF8C42', fontSize: 14 },
  errorText: { color: '#e53935', fontSize: 13, marginBottom: 8, textAlign: 'center', width: '100%' },
});
