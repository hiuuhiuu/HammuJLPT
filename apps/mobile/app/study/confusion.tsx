import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ActivityIndicator,
} from 'react-native';
import { useState, useEffect } from 'react';
import { router } from 'expo-router';
import { api } from '../../src/lib/api';

interface QuizQuestion {
  id: string;
  word: string;
  choices: string[];
  correctIndex: number;
  hint: { similar: string[]; description: string };
}

export default function ConfusionScreen() {
  const [questions, setQuestions] = useState<QuizQuestion[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [loading, setLoading] = useState(true);
  const [done, setDone] = useState(false);

  useEffect(() => {
    api.get<QuizQuestion[]>('/cards/confusion-quiz?limit=10')
      .then((data) => setQuestions(data))
      .catch(() => setQuestions([]))
      .finally(() => setLoading(false));
  }, []);

  const handleSelect = (index: number) => {
    if (selectedIndex !== null) return; // 이미 선택됨
    setSelectedIndex(index);
    if (index === questions[currentIndex].correctIndex) {
      setScore((s) => s + 1);
    }
  };

  const handleNext = () => {
    if (currentIndex + 1 >= questions.length) {
      setDone(true);
      return;
    }
    setCurrentIndex((i) => i + 1);
    setSelectedIndex(null);
  };

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#FF8C42" />
      </View>
    );
  }

  if (questions.length === 0) {
    return (
      <View style={styles.center}>
        <Text style={styles.emptyEmoji}>😅</Text>
        <Text style={styles.emptyTitle}>퀴즈 데이터가 없어요</Text>
        <Text style={styles.emptyDesc}>유사 한자 데이터를 추가하면 나타납니다.</Text>
        <TouchableOpacity style={styles.doneButton} onPress={() => router.back()}>
          <Text style={styles.doneButtonText}>돌아가기</Text>
        </TouchableOpacity>
      </View>
    );
  }

  if (done) {
    const total = questions.length;
    const pct = Math.round((score / total) * 100);
    return (
      <View style={styles.container}>
        <Text style={styles.doneTitle}>테스트 완료! 🎓</Text>
        <View style={styles.scoreCard}>
          <Text style={styles.scoreEmoji}>{pct >= 80 ? '🏆' : pct >= 50 ? '😊' : '😅'}</Text>
          <Text style={styles.scoreText}>{score} / {total}</Text>
          <Text style={styles.scorePct}>{pct}%</Text>
        </View>
        <Text style={styles.scoreComment}>
          {pct >= 80 ? '완벽해요! 유사 한자 마스터!' : pct >= 50 ? '잘 하고 있어요. 조금만 더!' : '계속 연습하면 잘 할 수 있어요!'}
        </Text>
        <TouchableOpacity style={styles.doneButton} onPress={() => router.back()}>
          <Text style={styles.doneButtonText}>학습 화면으로</Text>
        </TouchableOpacity>
      </View>
    );
  }

  const question = questions[currentIndex];
  const isAnswered = selectedIndex !== null;
  const progress = (currentIndex / questions.length) * 100;

  return (
    <View style={styles.container}>
      {/* 헤더 */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()}>
          <Text style={styles.backBtn}>✕</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>유사 한자 구별</Text>
        <Text style={styles.progress}>{currentIndex + 1}/{questions.length}</Text>
      </View>

      {/* 진행 바 */}
      <View style={styles.progressBar}>
        <View style={[styles.progressFill, { width: `${progress}%` }]} />
      </View>

      {/* 문제 */}
      <View style={styles.questionCard}>
        <Text style={styles.questionLabel}>이 한자의 뜻은?</Text>
        <Text style={styles.questionKanji}>{question.word}</Text>
        {question.hint.similar.length > 0 && (
          <Text style={styles.questionHint}>cf. {question.hint.similar.join('、')}</Text>
        )}
      </View>

      {/* 선택지 */}
      <View style={styles.choicesGrid}>
        {question.choices.map((choice, i) => {
          let style = styles.choiceBtn;
          let textStyle = styles.choiceBtnText;
          if (isAnswered) {
            if (i === question.correctIndex) {
              style = { ...style, ...styles.choiceBtnCorrect };
              textStyle = { ...textStyle, ...styles.choiceBtnTextCorrect };
            } else if (i === selectedIndex) {
              style = { ...style, ...styles.choiceBtnWrong };
              textStyle = { ...textStyle, ...styles.choiceBtnTextWrong };
            }
          } else if (selectedIndex === i) {
            style = { ...style, ...styles.choiceBtnSelected };
          }
          return (
            <TouchableOpacity
              key={i}
              style={style}
              onPress={() => handleSelect(i)}
              disabled={isAnswered}
            >
              <Text style={textStyle}>{choice}</Text>
            </TouchableOpacity>
          );
        })}
      </View>

      {/* 정답 해설 */}
      {isAnswered && question.hint.description && (
        <View style={styles.hintBox}>
          <Text style={styles.hintText}>{question.hint.description}</Text>
        </View>
      )}

      {/* 다음 버튼 */}
      {isAnswered && (
        <TouchableOpacity style={styles.nextButton} onPress={handleNext}>
          <Text style={styles.nextButtonText}>
            {currentIndex + 1 >= questions.length ? '결과 보기' : '다음 →'}
          </Text>
        </TouchableOpacity>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FFF8F0', paddingHorizontal: 20, paddingTop: 56 },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#FFF8F0', gap: 12 },
  emptyEmoji: { fontSize: 64 },
  emptyTitle: { fontSize: 22, fontWeight: 'bold', color: '#2D2D2D' },
  emptyDesc: { fontSize: 14, color: '#888', textAlign: 'center', paddingHorizontal: 24 },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 },
  backBtn: { fontSize: 20, color: '#888', width: 32 },
  headerTitle: { fontSize: 16, fontWeight: '700', color: '#333' },
  progress: { fontSize: 14, color: '#888', width: 40, textAlign: 'right' },
  progressBar: { height: 6, backgroundColor: '#E8E0D8', borderRadius: 3, marginBottom: 24, overflow: 'hidden' },
  progressFill: { height: '100%', backgroundColor: '#9C27B0', borderRadius: 3 },
  questionCard: {
    backgroundColor: '#fff', borderRadius: 24, padding: 32,
    alignItems: 'center', marginBottom: 20,
    shadowColor: '#000', shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08, shadowRadius: 8, elevation: 3,
  },
  questionLabel: { fontSize: 14, color: '#aaa', marginBottom: 8 },
  questionKanji: { fontSize: 80, fontWeight: 'bold', color: '#2D2D2D', marginBottom: 8 },
  questionHint: { fontSize: 13, color: '#FF8C42' },
  choicesGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 10, marginBottom: 16 },
  choiceBtn: {
    width: '47%', backgroundColor: '#fff', borderRadius: 16, paddingVertical: 16,
    alignItems: 'center', borderWidth: 1.5, borderColor: '#F0EAE2',
  },
  choiceBtnSelected: { borderColor: '#9C27B0', backgroundColor: '#F3E5F5' },
  choiceBtnCorrect: { borderColor: '#4CAF50', backgroundColor: '#E8F5E9' },
  choiceBtnWrong: { borderColor: '#FF5252', backgroundColor: '#FFEBEE' },
  choiceBtnText: { fontSize: 16, fontWeight: '600', color: '#333' },
  choiceBtnTextCorrect: { color: '#2E7D32' },
  choiceBtnTextWrong: { color: '#C62828' },
  hintBox: {
    backgroundColor: '#FFF3E8', borderRadius: 12, padding: 14,
    borderWidth: 1, borderColor: '#FFD6A0', marginBottom: 16,
  },
  hintText: { fontSize: 13, color: '#666', lineHeight: 20 },
  nextButton: {
    backgroundColor: '#9C27B0', paddingVertical: 16,
    borderRadius: 16, alignItems: 'center',
  },
  nextButtonText: { color: '#fff', fontSize: 16, fontWeight: 'bold' },
  // 완료 화면
  doneTitle: { fontSize: 32, fontWeight: 'bold', textAlign: 'center', marginBottom: 28, marginTop: 40 },
  scoreCard: {
    backgroundColor: '#fff', borderRadius: 24, padding: 32,
    alignItems: 'center', marginBottom: 20, gap: 8,
    shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.08, shadowRadius: 8, elevation: 3,
  },
  scoreEmoji: { fontSize: 48 },
  scoreText: { fontSize: 40, fontWeight: 'bold', color: '#2D2D2D' },
  scorePct: { fontSize: 20, color: '#9C27B0', fontWeight: '700' },
  scoreComment: { fontSize: 16, color: '#666', textAlign: 'center', marginBottom: 32, lineHeight: 24 },
  doneButton: { backgroundColor: '#FF8C42', paddingVertical: 16, borderRadius: 16, alignItems: 'center' },
  doneButtonText: { color: '#fff', fontSize: 16, fontWeight: 'bold' },
});
