/**
 * Jisho.org 공개 API로 JLPT 어휘 자동 수집 → Supabase 삽입
 * 한국어 의미 매핑 테이블을 우선 적용, 없으면 영어 의미 그대로 저장
 *
 * 실행: npm run generate:jlpt-vocab --prefix apps/backend
 *      npm run generate:jlpt-vocab -- --level n5   (특정 레벨만)
 */
import { createClient } from '@supabase/supabase-js';
import * as dotenv from 'dotenv';
import * as path from 'path';

dotenv.config({ path: path.join(__dirname, '../../.env') });

const supabase = createClient(
  process.env.SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!,
);

// ──────────────────────────────────────────────────────────────────────────────
//  한국어 의미 매핑 테이블
//  Jisho가 반환하는 영어 의미(소문자) → 한국어 의미 배열
//  여기 없는 단어는 영어 의미 그대로 저장됨 (나중에 개선 가능)
// ──────────────────────────────────────────────────────────────────────────────
const EN_TO_KO: Record<string, string[]> = {
  // 기본 동사
  'to eat': ['먹다'],
  'to drink': ['마시다'],
  'to go': ['가다'],
  'to come': ['오다'],
  'to return home': ['귀가하다', '돌아가다'],
  'to return': ['돌아가다', '돌아오다'],
  'to see': ['보다'],
  'to look': ['보다', '바라보다'],
  'to look at': ['보다'],
  'to watch': ['보다', '시청하다'],
  'to listen': ['듣다'],
  'to hear': ['듣다'],
  'to speak': ['말하다', '이야기하다'],
  'to talk': ['이야기하다'],
  'to read': ['읽다'],
  'to write': ['쓰다'],
  'to buy': ['사다', '구입하다'],
  'to sell': ['팔다'],
  'to make': ['만들다'],
  'to use': ['사용하다', '쓰다'],
  'to enter': ['들어가다', '들어오다'],
  'to exit': ['나가다', '나오다'],
  'to leave': ['나가다', '떠나다'],
  'to meet': ['만나다'],
  'to wait': ['기다리다'],
  'to understand': ['이해하다', '알다'],
  'to know': ['알다', '알고 있다'],
  'to think': ['생각하다'],
  'to teach': ['가르치다'],
  'to study': ['공부하다'],
  'to work': ['일하다'],
  'to rest': ['쉬다'],
  'to play': ['놀다'],
  'to forget': ['잊다', '잊어버리다'],
  'to remember': ['기억하다', '외우다'],
  'to stand': ['서다'],
  'to sit': ['앉다'],
  'to walk': ['걷다'],
  'to run': ['달리다', '뛰다'],
  'to swim': ['수영하다'],
  'to hold': ['들다', '가지다'],
  'to open': ['열다'],
  'to close': ['닫다'],
  'to wash': ['씻다', '세탁하다'],
  'to ride': ['타다'],
  'to get off': ['내리다'],
  'to cut': ['자르다'],
  'to wear': ['입다'],
  'to take off': ['벗다'],
  'to put': ['놓다', '두다'],
  'to lend': ['빌려주다'],
  'to borrow': ['빌리다'],
  'to stay': ['묵다', '머물다'],
  'to arrive': ['도착하다'],
  'to cross': ['건너다'],
  'to turn': ['돌다', '회전하다'],
  'to send': ['보내다'],
  'to push': ['누르다', '밀다'],
  'to pull': ['당기다'],
  'to stop': ['멈추다', '세우다'],
  'to begin': ['시작하다'],
  'to start': ['시작하다'],
  'to finish': ['끝나다', '마치다'],
  'to end': ['끝나다'],
  'to become': ['되다'],
  'to learn': ['배우다'],
  'to laugh': ['웃다'],
  'to cry': ['울다'],
  'to put in': ['넣다'],
  'to take out': ['꺼내다', '제출하다'],
  'to sleep': ['자다'],
  'to wake up': ['일어나다', '깨다'],
  'to ask': ['묻다', '질문하다'],
  'to answer': ['대답하다'],
  'to show': ['보여주다'],
  'to give': ['주다'],
  'to receive': ['받다'],
  'to live': ['살다'],
  'to die': ['죽다'],
  'to move': ['이동하다', '움직이다'],
  'to try': ['시도하다', '해보다'],
  'to decide': ['결정하다'],
  'to prepare': ['준비하다'],
  'to clean': ['청소하다'],
  'to cook': ['요리하다'],
  'to sing': ['노래하다'],
  'to dance': ['춤추다'],
  'to drive': ['운전하다'],
  'to travel': ['여행하다'],
  'to sleep over': ['숙박하다'],
  'to call': ['전화하다', '부르다'],
  'to help': ['돕다', '도와주다'],
  'to change': ['바꾸다', '변하다'],
  'to grow': ['자라다', '성장하다'],
  'to fall': ['떨어지다'],
  'to drop': ['떨어뜨리다'],
  'to pick up': ['줍다', '집어들다'],
  'to choose': ['선택하다', '고르다'],
  'to look for': ['찾다'],
  'to find': ['찾다', '발견하다'],
  'to throw': ['던지다'],
  'to break': ['부수다', '깨다'],
  'to fix': ['고치다'],
  'to repair': ['수리하다'],
  'to build': ['짓다', '만들다'],
  'to carry': ['나르다', '운반하다'],
  'to pay': ['지불하다', '내다'],
  'to count': ['세다'],
  'to measure': ['재다', '측정하다'],
  'to rain': ['비가 오다'],
  'to snow': ['눈이 오다'],
  'to blow': ['불다'],
  'to shine': ['빛나다'],
  'to fall asleep': ['잠들다'],
  'to worry': ['걱정하다'],
  'to feel': ['느끼다'],
  'to hurt': ['아프다'],
  'to get tired': ['피곤해지다'],
  'to get angry': ['화내다'],
  'to be surprised': ['놀라다'],
  'to get excited': ['흥분하다'],
  'to experience': ['경험하다'],
  'to practice': ['연습하다'],
  'to explain': ['설명하다'],
  'to introduce': ['소개하다'],
  'to invite': ['초대하다'],
  'to reserve': ['예약하다'],
  'to apply': ['신청하다'],
  'to graduate': ['졸업하다'],
  'to enter school': ['입학하다'],
  'to marry': ['결혼하다'],
  'to divorce': ['이혼하다'],
  'to move house': ['이사하다'],
  'to save': ['저축하다', '아끼다'],
  'to spend': ['쓰다', '지출하다'],
  'to earn': ['벌다'],
  'to lose': ['잃다', '지다'],
  'to win': ['이기다'],
  'to fail': ['실패하다'],
  'to succeed': ['성공하다'],
  'to give up': ['포기하다'],
  'to continue': ['계속하다'],
  'to visit': ['방문하다'],
  'to check': ['확인하다'],
  'to compare': ['비교하다'],
  'to bother': ['귀찮게 하다'],
  'to inform': ['알리다'],
  'to report': ['보고하다'],
  'to consult': ['상담하다'],
  'to discuss': ['논의하다'],
  'to complain': ['불평하다'],
  'to apologize': ['사과하다'],
  'to thank': ['감사하다'],
  'to celebrate': ['축하하다'],
  'to support': ['지지하다', '응원하다'],
  'to follow': ['따르다'],
  'to lead': ['이끌다', '안내하다'],
  'to control': ['제어하다', '통제하다'],
  'to manage': ['관리하다'],
  'to plan': ['계획하다'],
  'to design': ['설계하다'],
  'to research': ['연구하다'],
  'to investigate': ['조사하다'],
  'to develop': ['개발하다'],
  'to grow up': ['성장하다'],
  'to protect': ['지키다', '보호하다'],
  'to attack': ['공격하다'],
  'to escape': ['도망가다'],
  'to hide': ['숨다', '감추다'],
  'to search': ['검색하다', '찾다'],
  'to deliver': ['배달하다'],
  'to distribute': ['나눠주다', '배포하다'],
  'to collect': ['모으다', '수집하다'],
  'to gather': ['모이다'],
  'to separate': ['나누다', '분리하다'],
  'to connect': ['연결하다'],
  'to disconnect': ['끊다'],
  'to share': ['공유하다', '나누다'],
  'to exchange': ['교환하다'],
  'to replace': ['교체하다'],
  'to remove': ['제거하다'],
  'to add': ['추가하다'],
  'to increase': ['증가하다', '늘다'],
  'to decrease': ['감소하다', '줄다'],
  'to improve': ['개선하다', '향상하다'],
  'to reduce': ['줄이다'],
  'to achieve': ['달성하다', '이루다'],
  'to complete': ['완성하다'],
  'to submit': ['제출하다'],
  'to reject': ['거절하다'],
  'to accept': ['수락하다', '받아들이다'],
  'to approve': ['승인하다'],
  'to agree': ['동의하다'],
  'to disagree': ['반대하다'],
  'to criticize': ['비판하다'],
  'to praise': ['칭찬하다'],
  'to encourage': ['격려하다'],
  'to advise': ['조언하다'],
  'to recommend': ['추천하다'],
  'to suggest': ['제안하다'],
  'to prohibit': ['금지하다'],
  'to allow': ['허락하다'],
  'to permit': ['허가하다'],
  'to participate': ['참가하다', '참여하다'],
  'to cooperate': ['협력하다'],
  'to compete': ['경쟁하다'],
  'to attend': ['참석하다', '출석하다'],
  'to skip': ['빠지다', '결석하다'],
  'to pass': ['통과하다', '지나가다'],
  'to fail (exam)': ['낙제하다'],
  'to graduate from': ['졸업하다'],
  'to import': ['수입하다'],
  'to export': ['수출하다'],
  'to produce': ['생산하다'],
  'to consume': ['소비하다'],

  // 기본 명사 - 일상
  'person': ['사람', '인'],
  'people': ['사람들', '인'],
  'man': ['남자', '남성'],
  'woman': ['여자', '여성'],
  'child': ['아이', '어린이'],
  'boy': ['남자아이', '소년'],
  'girl': ['여자아이', '소녀'],
  'baby': ['아기'],
  'adult': ['어른', '성인'],
  'friend': ['친구'],
  'family': ['가족'],
  'mother': ['어머니', '엄마'],
  'father': ['아버지', '아빠'],
  'older brother': ['형', '오빠'],
  'older sister': ['누나', '언니'],
  'younger brother': ['남동생'],
  'younger sister': ['여동생'],
  'grandfather': ['할아버지'],
  'grandmother': ['할머니'],
  'husband': ['남편'],
  'wife': ['아내', '부인'],
  'son': ['아들'],
  'daughter': ['딸'],
  'grandchild': ['손자', '손녀'],
  'teacher': ['선생님', '교사'],
  'student': ['학생'],
  'doctor': ['의사'],
  'nurse': ['간호사'],
  'police officer': ['경찰관'],
  'firefighter': ['소방관'],
  'driver': ['운전사'],
  'cook': ['요리사'],
  'singer': ['가수'],
  'actor': ['배우'],
  'athlete': ['운동선수'],
  'company employee': ['회사원'],
  'office worker': ['회사원', '직장인'],
  'part-time worker': ['아르바이트', '파트타임 근무자'],
  'foreigner': ['외국인'],
  'neighbor': ['이웃'],
  'host': ['주인'],
  'guest': ['손님'],

  // 장소
  'house': ['집'],
  'home': ['집', '가정'],
  'room': ['방'],
  'school': ['학교'],
  'university': ['대학교', '대학'],
  'kindergarten': ['유치원'],
  'library': ['도서관'],
  'hospital': ['병원'],
  'bank': ['은행'],
  'post office': ['우체국'],
  'police station': ['경찰서'],
  'fire station': ['소방서'],
  'church': ['교회'],
  'temple': ['절', '사원'],
  'shrine': ['신사'],
  'museum': ['박물관'],
  'park': ['공원'],
  'station': ['역'],
  'airport': ['공항'],
  'hotel': ['호텔'],
  'restaurant': ['레스토랑', '식당'],
  'store': ['가게'],
  'shop': ['가게', '상점'],
  'supermarket': ['슈퍼마켓', '마트'],
  'convenience store': ['편의점'],
  'department store': ['백화점'],
  'market': ['시장'],
  'factory': ['공장'],
  'office': ['사무실'],
  'company': ['회사'],
  'elevator': ['엘리베이터'],
  'stairs': ['계단'],
  'entrance': ['입구', '현관'],
  'exit': ['출구'],
  'toilet': ['화장실'],
  'bathroom': ['욕실', '화장실'],
  'kitchen': ['부엌', '주방'],
  'living room': ['거실'],
  'bedroom': ['침실'],
  'garden': ['정원'],
  'city': ['도시', '시'],
  'town': ['마을', '읍'],
  'village': ['마을', '촌'],
  'country': ['나라', '국가'],
  'street': ['거리', '도로'],
  'road': ['길', '도로'],
  'bridge': ['다리', '교'],
  'mountain': ['산'],
  'sea': ['바다'],
  'ocean': ['바다', '대양'],
  'river': ['강', '하천'],
  'lake': ['호수'],
  'pool': ['수영장'],
  'forest': ['숲'],
  'field': ['들판', '밭'],
  'island': ['섬'],
  'sky': ['하늘'],
  'north': ['북쪽', '북'],
  'south': ['남쪽', '남'],
  'east': ['동쪽', '동'],
  'west': ['서쪽', '서'],
  'right': ['오른쪽', '우'],
  'left': ['왼쪽', '좌'],
  'front': ['앞'],
  'behind': ['뒤'],
  'above': ['위'],
  'below': ['아래'],
  'inside': ['안', '내부'],
  'outside': ['밖', '외부'],
  'next to': ['옆', '이웃'],
  'middle': ['가운데', '중간'],

  // 음식/음료
  'food': ['음식'],
  'meal': ['식사'],
  'breakfast': ['아침식사'],
  'lunch': ['점심식사'],
  'dinner': ['저녁식사'],
  'rice': ['밥', '쌀'],
  'bread': ['빵'],
  'meat': ['고기'],
  'fish': ['물고기', '생선'],
  'vegetables': ['야채', '채소'],
  'fruit': ['과일'],
  'egg': ['달걀', '계란'],
  'milk': ['우유'],
  'water': ['물'],
  'tea': ['차'],
  'green tea': ['녹차'],
  'coffee': ['커피'],
  'juice': ['주스'],
  'beer': ['맥주'],
  'wine': ['와인'],
  'sake': ['술', '사케'],
  'soup': ['국', '수프'],
  'noodles': ['국수', '면'],
  'ramen': ['라멘', '라면'],
  'sushi': ['스시', '초밥'],
  'soba': ['소바', '메밀국수'],
  'udon': ['우동'],
  'tempura': ['덴푸라', '튀김'],
  'curry': ['카레'],
  'cake': ['케이크'],
  'ice cream': ['아이스크림'],
  'chocolate': ['초콜릿'],
  'candy': ['사탕', '캔디'],
  'snack': ['간식', '과자'],
  'salt': ['소금'],
  'sugar': ['설탕'],
  'oil': ['기름'],
  'butter': ['버터'],
  'sauce': ['소스'],
  'apple': ['사과'],
  'orange': ['오렌지', '주황색'],
  'banana': ['바나나'],
  'strawberry': ['딸기'],
  'grape': ['포도'],
  'tomato': ['토마토'],
  'potato': ['감자'],
  'carrot': ['당근'],
  'onion': ['양파'],
  'cabbage': ['양배추'],
  'tofu': ['두부'],
  'beef': ['소고기'],
  'pork': ['돼지고기'],
  'chicken': ['닭고기'],
  'shrimp': ['새우'],

  // 사물/물건
  'book': ['책'],
  'pen': ['펜'],
  'pencil': ['연필'],
  'eraser': ['지우개'],
  'notebook': ['노트', '공책'],
  'bag': ['가방'],
  'wallet': ['지갑'],
  'umbrella': ['우산'],
  'glasses': ['안경'],
  'watch': ['시계'],
  'clock': ['시계'],
  'key': ['열쇠', '키'],
  'card': ['카드'],
  'paper': ['종이'],
  'newspaper': ['신문'],
  'magazine': ['잡지'],
  'letter': ['편지'],
  'stamp': ['우표'],
  'map': ['지도'],
  'ticket': ['티켓', '표'],
  'camera': ['카메라'],
  'television': ['텔레비전', 'TV'],
  'radio': ['라디오'],
  'computer': ['컴퓨터'],
  'smartphone': ['스마트폰', '휴대폰'],
  'phone': ['전화', '전화기'],
  'mobile phone': ['휴대폰', '핸드폰'],
  'chair': ['의자'],
  'table': ['테이블', '탁자'],
  'desk': ['책상'],
  'bed': ['침대'],
  'sofa': ['소파'],
  'shelf': ['선반'],
  'door': ['문'],
  'window': ['창문'],
  'wall': ['벽'],
  'floor': ['바닥'],
  'ceiling': ['천장'],
  'refrigerator': ['냉장고'],
  'washing machine': ['세탁기'],
  'air conditioner': ['에어컨'],
  'heater': ['히터', '난방기'],
  'pillow': ['베개'],
  'blanket': ['담요', '이불'],
  'towel': ['수건'],
  'soap': ['비누'],
  'medicine': ['약'],
  'scissors': ['가위'],
  'knife': ['칼'],
  'box': ['상자', '박스'],
  'bottle': ['병'],
  'cup': ['컵'],
  'glass': ['유리컵', '유리'],
  'plate': ['접시'],
  'bowl': ['그릇', '공기'],
  'chopsticks': ['젓가락'],
  'fork': ['포크'],
  'spoon': ['숟가락'],
  'money': ['돈'],
  'coin': ['동전'],
  'bill': ['지폐'],
  'receipt': ['영수증'],

  // 옷
  'clothes': ['옷', '의복'],
  'shirt': ['셔츠'],
  'pants': ['바지'],
  'skirt': ['치마'],
  'dress': ['드레스', '원피스'],
  'coat': ['코트'],
  'jacket': ['재킷'],
  'shoes': ['신발', '구두'],
  'socks': ['양말'],
  'hat': ['모자'],
  'scarf': ['스카프', '머플러'],
  'gloves': ['장갑'],

  // 신체
  'body': ['몸', '신체'],
  'head': ['머리'],
  'face': ['얼굴'],
  'eye': ['눈'],
  'ear': ['귀'],
  'nose': ['코'],
  'mouth': ['입'],
  'teeth': ['이', '치아'],
  'tongue': ['혀'],
  'neck': ['목'],
  'shoulder': ['어깨'],
  'arm': ['팔'],
  'hand': ['손'],
  'finger': ['손가락'],
  'chest': ['가슴'],
  'stomach': ['배'],
  'back': ['등', '허리'],
  'leg': ['다리'],
  'foot': ['발'],
  'toe': ['발가락'],
  'hair': ['머리카락'],
  'skin': ['피부'],
  'bone': ['뼈'],
  'heart': ['심장', '마음'],
  'brain': ['뇌'],
  'blood': ['혈액', '피'],
  'voice': ['목소리'],

  // 교통/이동
  'car': ['자동차', '차'],
  'bus': ['버스'],
  'train': ['기차', '전철'],
  'subway': ['지하철'],
  'taxi': ['택시'],
  'bicycle': ['자전거'],
  'motorcycle': ['오토바이'],
  'airplane': ['비행기'],
  'ship': ['배', '선박'],
  'boat': ['보트', '배'],
  'ferry': ['페리'],
  'platform': ['플랫폼', '홈'],
  'baggage': ['수하물', '짐'],
  'luggage': ['짐', '수하물'],
  'trip': ['여행'],
  'travel': ['여행'],

  // 시간/날짜
  'morning': ['아침'],
  'noon': ['정오', '낮'],
  'afternoon': ['오후'],
  'evening': ['저녁'],
  'night': ['밤'],
  'time': ['시간', '때'],
  'hour': ['시간', '시'],
  'minute': ['분'],
  'second': ['초'],
  'day': ['날', '하루'],
  'week': ['주'],
  'month': ['달', '월'],
  'year': ['년', '해'],
  'today': ['오늘'],
  'yesterday': ['어제'],
  'tomorrow': ['내일'],
  'the day after tomorrow': ['모레'],
  'the day before yesterday': ['그제', '그저께'],
  'this week': ['이번 주'],
  'last week': ['지난 주'],
  'next week': ['다음 주'],
  'this month': ['이번 달'],
  'last month': ['지난 달'],
  'next month': ['다음 달'],
  'this year': ['올해'],
  'last year': ['작년'],
  'next year': ['내년'],
  'spring': ['봄'],
  'summer': ['여름'],
  'autumn': ['가을'],
  'fall': ['가을'],
  'winter': ['겨울'],
  'monday': ['월요일'],
  'tuesday': ['화요일'],
  'wednesday': ['수요일'],
  'thursday': ['목요일'],
  'friday': ['금요일'],
  'saturday': ['토요일'],
  'sunday': ['일요일'],
  'holiday': ['휴일', '공휴일'],
  'vacation': ['방학', '휴가'],
  'birthday': ['생일'],
  'anniversary': ['기념일'],

  // 날씨
  'weather': ['날씨', '기상'],
  'sunny': ['맑음', '화창하다'],
  'cloudy': ['흐림', '흐리다'],
  'rain': ['비'],
  'snow': ['눈'],
  'wind': ['바람'],
  'storm': ['폭풍'],
  'typhoon': ['태풍'],
  'earthquake': ['지진'],
  'temperature': ['온도', '기온'],
  'hot': ['덥다', '뜨겁다'],
  'cold': ['춥다', '차갑다', '감기'],
  'warm': ['따뜻하다'],
  'cool': ['시원하다'],

  // 학교/공부
  'class': ['수업', '학급'],
  'classroom': ['교실'],
  'blackboard': ['칠판'],
  'textbook': ['교과서'],
  'homework': ['숙제'],
  'exam': ['시험'],
  'test': ['테스트', '시험'],
  'question': ['질문'],
  'answer': ['대답', '답'],
  'dictionary': ['사전'],
  'grammar': ['문법'],
  'vocabulary': ['어휘', '단어'],
  'reading': ['읽기', '독해', '독서'],
  'writing': ['쓰기'],
  'listening': ['듣기'],
  'speaking': ['말하기'],
  'subject': ['과목'],
  'mathematics': ['수학'],
  'science': ['과학'],
  'history': ['역사'],
  'geography': ['지리'],
  'music': ['음악'],
  'art': ['미술'],
  'physical education': ['체육'],
  'club': ['동아리', '클럽'],
  'graduation': ['졸업'],
  'entrance ceremony': ['입학식'],

  // 형용사 - 성질
  'big': ['크다', '큰'],
  'large': ['크다', '큰'],
  'small': ['작다', '작은'],
  'little': ['작다', '적다'],
  'long': ['길다', '긴'],
  'short': ['짧다', '짧은'],
  'tall': ['키가 크다', '높다'],
  'high': ['높다', '높은'],
  'low': ['낮다', '낮은'],
  'wide': ['넓다', '넓은'],
  'narrow': ['좁다', '좁은'],
  'heavy': ['무겁다'],
  'light': ['가볍다'],
  'fast': ['빠르다', '빠른'],
  'quick': ['빠르다'],
  'slow': ['느리다', '느린'],
  'new': ['새롭다', '새로운'],
  'old': ['오래되다', '낡다'],
  'young': ['젊다', '어리다'],
  'good': ['좋다'],
  'bad': ['나쁘다'],
  'beautiful': ['아름답다', '예쁘다'],
  'pretty': ['예쁘다', '귀엽다'],
  'ugly': ['못생기다', '추하다'],
  'clean': ['깨끗하다'],
  'dirty': ['더럽다'],
  'hot (temperature)': ['덥다', '뜨겁다'],
  'cold (temperature)': ['춥다', '차갑다'],
  'comfortable': ['편안하다'],
  'uncomfortable': ['불편하다'],
  'easy': ['쉽다'],
  'difficult': ['어렵다'],
  'hard': ['어렵다', '딱딱하다'],
  'soft': ['부드럽다'],
  'strong': ['강하다'],
  'weak': ['약하다'],
  'rich': ['부유하다', '풍부하다'],
  'poor': ['가난하다'],
  'expensive': ['비싸다'],
  'cheap': ['싸다', '저렴하다'],
  'important': ['중요하다'],
  'necessary': ['필요하다'],
  'useful': ['유용하다', '편리하다'],
  'convenient': ['편리하다'],
  'inconvenient': ['불편하다'],
  'safe': ['안전하다'],
  'dangerous': ['위험하다'],
  'free': ['자유롭다', '무료이다'],
  'busy': ['바쁘다'],
  'free (time)': ['시간이 있다', '한가하다'],
  'interesting': ['흥미롭다', '재미있다'],
  'boring': ['지루하다', '재미없다'],
  'fun': ['즐겁다', '재미있다'],
  'lonely': ['외롭다'],
  'happy': ['행복하다'],
  'sad': ['슬프다'],
  'scary': ['무섭다'],
  'surprising': ['놀랍다'],
  'embarrassing': ['부끄럽다'],
  'delicious': ['맛있다'],
  'tasty': ['맛있다'],
  'disgusting': ['맛없다', '역겹다'],
  'sweet': ['달다', '달콤하다'],
  'salty': ['짜다'],
  'spicy': ['맵다'],
  'bitter': ['쓰다'],
  'sour': ['시다'],
  'painful': ['아프다'],
  'sleepy': ['졸리다'],
  'tired': ['피곤하다'],
  'hungry': ['배고프다'],
  'thirsty': ['목마르다'],
  'healthy': ['건강하다'],
  'sick': ['아프다', '병들다'],
  'kind': ['친절하다'],
  'gentle': ['부드럽다', '온화하다'],
  'strict': ['엄격하다'],
  'honest': ['솔직하다', '정직하다'],
  'serious': ['진지하다', '심각하다'],
  'cheerful': ['명랑하다', '활발하다'],
  'quiet': ['조용하다'],
  'lively': ['활기차다', '시끄럽다'],
  'smart': ['똑똑하다', '영리하다'],
  'stupid': ['어리석다'],
  'famous': ['유명하다'],
  'popular': ['인기 있다'],
  'special': ['특별하다'],
  'ordinary': ['평범하다', '보통이다'],
  'strange': ['이상하다', '낯설다'],
  'normal': ['정상적이다', '보통이다'],
  'same': ['같다'],
  'different': ['다르다'],
  'similar': ['비슷하다'],
  'correct': ['올바르다', '맞다'],
  'wrong': ['틀리다', '잘못되다'],
  'true': ['사실이다', '진짜이다'],
  'false': ['거짓이다'],
  'possible': ['가능하다'],
  'impossible': ['불가능하다'],
  'sure': ['확실하다'],
  'careful': ['조심스럽다', '신중하다'],
  'polite': ['정중하다', '예의 바르다'],
  'rude': ['무례하다'],

  // 자주 쓰는 부사/접속사
  'very': ['매우', '아주'],
  'a little': ['조금', '약간'],
  'a lot': ['많이'],
  'often': ['자주', '종종'],
  'sometimes': ['때때로', '가끔'],
  'always': ['항상', '늘'],
  'never': ['절대', '결코'],
  'already': ['이미', '벌써'],
  'not yet': ['아직'],
  'soon': ['곧'],
  'gradually': ['점점', '서서히'],
  'suddenly': ['갑자기'],
  'again': ['다시', '또'],
  'still': ['아직', '여전히'],
  'more': ['더', '더욱'],
  'most': ['가장', '제일'],
  'slowly': ['천천히'],
  'quickly': ['빨리'],
  'together': ['함께', '같이'],
  'alone': ['혼자'],
  'recently': ['최근에', '요즘'],
  'before': ['이전에', '전에'],
  'after': ['이후에', '나중에'],
  'now': ['지금', '현재'],
  'finally': ['드디어', '마침내'],
  'for the first time': ['처음으로'],
  'for example': ['예를 들면'],
  'however': ['그러나', '하지만'],
  'therefore': ['따라서', '그래서'],
  'also': ['또한', '~도'],
  'maybe': ['아마', '혹시'],
  'probably': ['아마', '~일 것 같다'],
  'certainly': ['확실히', '분명히'],
  'of course': ['물론'],
  'especially': ['특히', '특별히'],
  'only': ['오직', '~만'],
  'about': ['약', '~쯤'],
  'approximately': ['약', '대략'],

  // 숫자/계량
  'number': ['숫자', '번호'],
  'amount': ['양', '금액'],
  'price': ['가격', '값'],
  'weight': ['무게'],
  'height': ['키', '높이'],
  'length': ['길이'],
  'size': ['크기', '사이즈'],
  'color': ['색', '색깔'],
  'red': ['빨간색', '빨갛다'],
  'blue': ['파란색', '파랗다'],
  'yellow': ['노란색', '노랗다'],
  'green': ['녹색', '초록색'],
  'white': ['흰색', '하얗다'],
  'black': ['검은색', '검다'],
  'pink': ['분홍색'],
  'brown': ['갈색'],
  'gray': ['회색'],
  'purple': ['보라색'],

  // 건강/의료
  'health': ['건강'],
  'illness': ['병', '질병'],
  'disease': ['병', '질환'],
  'fever': ['열'],
  'headache': ['두통'],
  'stomachache': ['복통'],
  'injury': ['부상'],
  'pain': ['통증', '아픔'],
  'drug': ['약'],
  'clinic': ['클리닉', '의원'],
  'operation': ['수술'],
  'treatment': ['치료'],
  'examination': ['검사', '진찰'],
  'appointment': ['예약'],
  'exercise': ['운동'],
  'diet': ['식이요법', '다이어트'],

  // 사회/직장
  'work': ['일', '업무'],
  'job': ['직업', '일'],
  'business': ['사업', '비즈니스'],
  'meeting': ['회의', '모임'],
  'project': ['프로젝트'],
  'schedule': ['일정', '스케줄'],
  'plan': ['계획'],
  'report': ['보고서', '보고'],
  'contract': ['계약'],
  'salary': ['급여', '월급'],
  'boss': ['상사', '사장'],
  'colleague': ['동료'],
  'staff': ['직원'],
  'customer': ['고객', '손님'],
  'society': ['사회'],
  'politics': ['정치'],
  'economy': ['경제'],
  'culture': ['문화'],
  'tradition': ['전통'],
  'law': ['법', '법률'],
  'rule': ['규칙', '규정'],
  'news': ['뉴스', '소식'],
  'information': ['정보'],
  'internet': ['인터넷'],
  'website': ['웹사이트'],
  'email': ['이메일'],
  'address': ['주소'],

  // 자연
  'nature': ['자연'],
  'animal': ['동물'],
  'plant': ['식물'],
  'flower': ['꽃'],
  'tree': ['나무'],
  'grass': ['풀', '잔디'],
  'leaf': ['잎'],
  'seed': ['씨앗'],
  'fruit (of a tree)': ['열매'],
  'sun': ['태양', '해'],
  'moon': ['달'],
  'star': ['별'],
  'earth': ['지구'],
  'desert': ['사막'],
  'air': ['공기'],
  'fire': ['불'],
  'water (element)': ['물'],
  'stone': ['돌'],
  'dog': ['개'],
  'cat': ['고양이'],
  'bird': ['새'],
  'fish (animal)': ['물고기'],
  'rabbit': ['토끼'],
  'horse': ['말'],
  'cow': ['소'],
  'pig': ['돼지'],
  'monkey': ['원숭이'],
  'bear': ['곰'],
  'elephant': ['코끼리'],
  'lion': ['사자'],
  'tiger': ['호랑이'],
  'snake': ['뱀'],
  'insect': ['곤충'],

  // 감정
  'joy': ['기쁨', '즐거움'],
  'happiness': ['행복'],
  'sadness': ['슬픔'],
  'anger': ['화', '분노'],
  'fear': ['두려움', '공포'],
  'surprise': ['놀람'],
  'love': ['사랑'],
  'loneliness': ['외로움'],
  'anxiety': ['불안'],
  'stress': ['스트레스'],
  'hope': ['희망'],
  'dream': ['꿈'],
  'excitement': ['흥분', '설렘'],
  'boredom': ['지루함'],
  'satisfaction': ['만족'],
  'disappointment': ['실망'],
  'regret': ['후회'],
  'pride': ['자부심', '자랑'],
  'shame': ['부끄러움', '수치'],
  'envy': ['부러움', '질투'],
  'gratitude': ['감사'],
  'worry': ['걱정'],
  'relief': ['안도', '안심'],

  // 취미/스포츠
  'hobby': ['취미'],
  'sports': ['스포츠'],
  'baseball': ['야구'],
  'soccer': ['축구'],
  'basketball': ['농구'],
  'volleyball': ['배구'],
  'tennis': ['테니스'],
  'badminton': ['배드민턴'],
  'swimming': ['수영'],
  'running': ['달리기'],
  'cycling': ['자전거 타기'],
  'skiing': ['스키'],
  'mountain climbing': ['등산'],
  'fishing': ['낚시'],
  'cooking': ['요리'],
  'singing': ['노래', '가창'],
  'dancing': ['춤', '댄스'],
  'painting': ['그림', '회화'],
  'photography': ['사진촬영'],
  'games': ['게임'],
  'shopping': ['쇼핑'],

  // 기타 유용한 표현
  'please': ['제발', '~해 주세요'],
  'thank you': ['감사합니다', '고마워요'],
  'sorry': ['미안합니다', '죄송합니다'],
  'excuse me': ['실례합니다'],
  'no problem': ['괜찮습니다'],
  'welcome': ['어서 오세요'],
};

// ──────────────────────────────────────────────────────────────────────────────
//  한자 한국어 의미 패턴 매핑 (일한 동음이의어: 한자 같으면 의미도 같음)
// ──────────────────────────────────────────────────────────────────────────────
const SINO_KO_DIRECT: Record<string, string[]> = {
  '旅行': ['여행'],
  '生活': ['생활'],
  '社会': ['사회'],
  '経済': ['경제'],
  '政治': ['정치'],
  '文化': ['문화'],
  '教育': ['교육'],
  '医療': ['의료'],
  '健康': ['건강'],
  '運動': ['운동'],
  '音楽': ['음악'],
  '映画': ['영화'],
  '写真': ['사진'],
  '料理': ['요리'],
  '勉強': ['공부'],
  '練習': ['연습'],
  '準備': ['준비'],
  '説明': ['설명'],
  '質問': ['질문'],
  '回答': ['대답', '회답'],
  '情報': ['정보'],
  '通信': ['통신'],
  '連絡': ['연락'],
  '会議': ['회의'],
  '計画': ['계획'],
  '予定': ['예정'],
  '問題': ['문제'],
  '解決': ['해결'],
  '成功': ['성공'],
  '失敗': ['실패'],
  '努力': ['노력'],
  '注意': ['주의'],
  '確認': ['확인'],
  '判断': ['판단'],
  '決定': ['결정'],
  '選択': ['선택'],
  '評価': ['평가'],
  '感謝': ['감사'],
  '理解': ['이해'],
  '関係': ['관계'],
  '目的': ['목적'],
  '理由': ['이유'],
  '意見': ['의견'],
  '感情': ['감정'],
  '記憶': ['기억'],
  '経験': ['경험'],
  '発展': ['발전'],
  '変化': ['변화'],
  '影響': ['영향'],
  '環境': ['환경'],
  '世界': ['세계'],
  '国際': ['국제'],
  '地域': ['지역'],
  '組織': ['조직'],
  '制度': ['제도'],
  '方法': ['방법'],
  '技術': ['기술'],
  '科学': ['과학'],
  '研究': ['연구'],
  '発見': ['발견'],
  '発明': ['발명'],
  '産業': ['산업'],
  '経営': ['경영'],
  '管理': ['관리'],
  '協力': ['협력'],
  '競争': ['경쟁'],
  '交流': ['교류'],
  '交換': ['교환'],
  '提案': ['제안'],
  '報告': ['보고'],
  '相談': ['상담'],
  '申請': ['신청'],
  '許可': ['허가'],
  '承認': ['승인'],
  '拒否': ['거부'],
  '批判': ['비판'],
  '賛成': ['찬성'],
  '反対': ['반대'],
  '参加': ['참가'],
  '出席': ['출석'],
  '欠席': ['결석'],
  '遅刻': ['지각'],
  '卒業': ['졸업'],
  '入学': ['입학'],
  '進学': ['진학'],
  '就職': ['취직'],
  '退職': ['퇴직'],
  '結婚': ['결혼'],
  '離婚': ['이혼'],
  '移動': ['이동'],
  '出発': ['출발'],
  '到着': ['도착'],
  '送迎': ['송영'],
  '予約': ['예약'],
  '注文': ['주문'],
  '購入': ['구입'],
  '販売': ['판매'],
  '支払': ['지불'],
  '収入': ['수입'],
  '支出': ['지출'],
  '節約': ['절약'],
  '投資': ['투자'],
  '貯金': ['저금', '저축'],
  '借金': ['빚', '부채'],
  '税金': ['세금'],
  '保険': ['보험'],
  '医師': ['의사'],
  '看護師': ['간호사'],
  '薬剤師': ['약사'],
  '弁護士': ['변호사'],
  '教師': ['교사'],
  '公務員': ['공무원'],
  '会社員': ['회사원'],
  '料理人': ['요리사'],
  '芸術家': ['예술가'],
  '音楽家': ['음악가'],
  '運動選手': ['운동선수'],
  '警察官': ['경찰관'],
  '消防士': ['소방사'],
  '工場': ['공장'],
  '駅': ['역'],
  '空港': ['공항'],
  '港': ['항구'],
  '病院': ['병원'],
  '銀行': ['은행'],
  '郵便局': ['우체국'],
  '図書館': ['도서관'],
  '学校': ['학교'],
  '大学': ['대학교'],
  '小学校': ['초등학교'],
  '中学校': ['중학교'],
  '高校': ['고등학교'],
  '幼稚園': ['유치원'],
  '美術館': ['미술관'],
  '博物館': ['박물관'],
  '映画館': ['영화관'],
  '劇場': ['극장'],
  '体育館': ['체육관'],
  '公園': ['공원'],
  '市場': ['시장'],
  '電気': ['전기'],
  '水道': ['수도'],
  '交通': ['교통'],
  '道路': ['도로'],
  '橋': ['다리', '교'],
  '信号': ['신호'],
  '公共': ['공공'],
  '私立': ['사립'],
  '国立': ['국립'],
  '地震': ['지진'],
  '台風': ['태풍'],
  '洪水': ['홍수'],
  '天気': ['날씨'],
  '気候': ['기후'],
  '季節': ['계절'],
  '自然': ['자연'],
};

// ──────────────────────────────────────────────────────────────────────────────
//  Jisho API 응답 타입
// ──────────────────────────────────────────────────────────────────────────────
interface JishoResult {
  slug: string;
  is_common: boolean;
  jlpt: string[];
  japanese: Array<{ word?: string; reading: string }>;
  senses: Array<{
    english_definitions: string[];
    parts_of_speech: string[];
    tags: string[];
    info: string[];
    restrictions: string[];
    see_also: string[];
    antonyms: string[];
    source: string[];
    links: Array<{ text: string; url: string }>;
  }>;
}

// ──────────────────────────────────────────────────────────────────────────────
//  의미 변환: 영어 → 한국어 (매핑 있으면 한국어, 없으면 영어 그대로)
// ──────────────────────────────────────────────────────────────────────────────
function translateMeanings(
  word: string,
  englishDefs: string[],
): string[] {
  // 1. 한자어 직접 매핑 확인
  if (SINO_KO_DIRECT[word]) return SINO_KO_DIRECT[word];

  // 2. 영어 의미별 한국어 매핑 확인
  const koResults: string[] = [];
  for (const def of englishDefs.slice(0, 3)) {
    const lower = def.toLowerCase();
    // 정확한 매핑 먼저
    if (EN_TO_KO[lower]) {
      koResults.push(...EN_TO_KO[lower]);
      continue;
    }
    // 부분 매핑 시도
    let found = false;
    for (const [en, ko] of Object.entries(EN_TO_KO)) {
      if (lower.includes(en) || en.includes(lower)) {
        koResults.push(...ko);
        found = true;
        break;
      }
    }
    // 매핑 없으면 영어 그대로 (리뷰 필요 표시)
    if (!found) koResults.push(def);
  }

  return [...new Set(koResults)].slice(0, 3);
}

// ──────────────────────────────────────────────────────────────────────────────
//  단어 타입 결정
// ──────────────────────────────────────────────────────────────────────────────
function getWordType(word: string, partsOfSpeech: string[]): 'kanji' | 'vocab' | 'expression' {
  // 한자만으로 구성된 단일 글자 → kanji
  const kanjiRegex = /^[\u4e00-\u9faf\u3400-\u4dbf]$/;
  if (kanjiRegex.test(word)) return 'kanji';

  // 숙어/표현
  if (partsOfSpeech.some(p =>
    p.includes('expression') || p.includes('phrase') || p.includes('interjection')
  )) return 'expression';

  return 'vocab';
}

// ──────────────────────────────────────────────────────────────────────────────
//  Jisho API 페이지 fetching
// ──────────────────────────────────────────────────────────────────────────────
async function fetchPage(level: string, page: number): Promise<{ data: JishoResult[]; total: number }> {
  const url = `https://jisho.org/api/v1/search/words?keyword=%23jlpt-${level}&page=${page}`;
  const res = await fetch(url, {
    headers: { 'User-Agent': 'HJLPT-study-app/1.0' },
  });
  if (!res.ok) throw new Error(`HTTP ${res.status} for page ${page}`);
  const json = await res.json() as any;
  return { data: json.data || [], total: json.meta?.total || 0 };
}

function sleep(ms: number) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

// ──────────────────────────────────────────────────────────────────────────────
//  메인 처리
// ──────────────────────────────────────────────────────────────────────────────
async function processLevel(levelCode: string, certLevel: string) {
  console.log(`\n${'═'.repeat(60)}`);
  console.log(`  ${certLevel} 처리 시작 (Jisho: #jlpt-${levelCode})`);
  console.log(`${'═'.repeat(60)}`);

  // 기존 단어 로드
  const { data: existing } = await supabase
    .from('cards')
    .select('word')
    .eq('cert_level', certLevel)
    .eq('cert_type', 'JLPT');
  const existingSet = new Set((existing ?? []).map((c: any) => c.word));
  console.log(`  기존 DB: ${existingSet.size}개`);

  // Jisho에서 전체 단어 수 확인 (meta.total이 없는 경우 최대 100페이지까지 순회)
  const firstPage = await fetchPage(levelCode, 1);
  const total = firstPage.total;
  // Jisho API가 meta.total을 반환하지 않으면(0) 최대 100페이지로 고정
  const maxPages = total > 0 ? Math.min(Math.ceil(total / 20), 100) : 100;
  console.log(`  Jisho total=${total}, 최대 ${maxPages}페이지 순회 예정`);

  const newCards: any[] = [];
  let allResults: JishoResult[] = [...firstPage.data];

  // 나머지 페이지 fetch (빈 페이지 시 자동 중단)
  for (let page = 2; page <= maxPages; page++) {
    if (page % 5 === 0) process.stdout.write(` [page ${page}]`);
    try {
      const { data } = await fetchPage(levelCode, page);
      if (data.length === 0) {
        console.log(`\n  page ${page}: 데이터 없음 → 수집 완료`);
        break;
      }
      allResults.push(...data);
    } catch (e) {
      console.warn(`  page ${page} 실패, 건너뜀`);
    }
    await sleep(400); // rate limiting
  }
  console.log(`\n  총 ${allResults.length}개 수집`);

  // 카드 변환
  for (const result of allResults) {
    const jpEntry = result.japanese[0];
    if (!jpEntry) continue;

    const word = jpEntry.word || jpEntry.reading;
    if (!word) continue;
    if (existingSet.has(word)) continue; // 중복 스킵

    const reading = jpEntry.reading || word;
    const allEnDefs = result.senses.flatMap(s => s.english_definitions).slice(0, 5);
    const allPos = result.senses.flatMap(s => s.parts_of_speech);

    if (allEnDefs.length === 0) continue;

    const meanings = translateMeanings(word, allEnDefs);
    if (meanings.length === 0) continue;

    const wordType = getWordType(word, allPos);

    // 예문: 없으면 생략
    const card: any = {
      word,
      readings: [reading],
      meanings,
      cert_level: certLevel,
      cert_type: 'JLPT',
      word_type: wordType,
      examples: [],
    };

    // 단일 한자이면 radical/stroke_count 필드 추가 (기본값)
    if (wordType === 'kanji') {
      card.radical = null;
      card.stroke_count = null;
    }

    newCards.push(card);
    existingSet.add(word); // 같은 배치 내 중복 방지
  }

  console.log(`  신규 삽입 대상: ${newCards.length}개`);

  if (newCards.length === 0) {
    console.log('  ✅ 새로운 카드 없음');
    return;
  }

  // 배치 삽입 (100개씩)
  let inserted = 0;
  const BATCH = 100;
  for (let i = 0; i < newCards.length; i += BATCH) {
    const batch = newCards.slice(i, i + BATCH);
    const { error } = await supabase.from('cards').insert(batch);
    if (error) {
      console.error(`  배치 ${i / BATCH + 1} 오류:`, error.message);
    } else {
      inserted += batch.length;
    }
    await sleep(200);
  }

  console.log(`  ✅ ${certLevel} 완료: ${inserted}개 삽입`);
}

// ──────────────────────────────────────────────────────────────────────────────
//  실행
// ──────────────────────────────────────────────────────────────────────────────
async function main() {
  const arg = process.argv.find(a => a.startsWith('--level='))?.split('=')[1];

  const levels = [
    { code: 'n5', cert: 'N5' },
    { code: 'n4', cert: 'N4' },
    { code: 'n3', cert: 'N3' },
    { code: 'n2', cert: 'N2' },
    { code: 'n1', cert: 'N1' },
  ];

  const targets = arg
    ? levels.filter(l => l.code === arg.toLowerCase())
    : levels;

  if (targets.length === 0) {
    console.error(`알 수 없는 레벨: ${arg}. n5/n4/n3/n2/n1 중 하나를 지정하세요.`);
    process.exit(1);
  }

  console.log('🚀 JLPT 어휘 자동 수집 시작');
  console.log(`  대상: ${targets.map(t => t.cert).join(', ')}`);

  for (const level of targets) {
    await processLevel(level.code, level.cert);
    await sleep(1000);
  }

  // 최종 통계
  console.log('\n📊 최종 DB 현황:');
  for (const level of ['N5', 'N4', 'N3', 'N2', 'N1']) {
    const { count } = await supabase
      .from('cards')
      .select('*', { count: 'exact', head: true })
      .eq('cert_level', level)
      .eq('cert_type', 'JLPT');
    console.log(`  ${level}: ${count}개`);
  }

  console.log('\n✅ 완료!');
}

main().catch(console.error).finally(() => process.exit(0));
