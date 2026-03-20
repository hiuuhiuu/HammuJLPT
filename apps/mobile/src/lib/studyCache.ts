/**
 * 학습 그룹 prefetch 캐시
 * 홈 화면에서 미리 가져와 "지금 학습하기" 버튼 클릭 시 즉시 사용
 */

const CACHE_TTL_MS = 5 * 60 * 1000; // 5분

let _data: any[] | null = null;
let _promise: Promise<any[]> | null = null;
let _fetchedAt = 0;

export function prefetchStudyGroup(fetcher: () => Promise<any[]>) {
  const now = Date.now();
  // 이미 유효한 캐시가 있으면 재사용
  if (_data && now - _fetchedAt < CACHE_TTL_MS) return;
  // 이미 fetch 중이면 중복 요청 방지
  if (_promise) return;

  _promise = fetcher()
    .then((data) => {
      _data = data;
      _fetchedAt = Date.now();
      _promise = null;
      return data;
    })
    .catch(() => {
      _promise = null;
      return [];
    });
}

export async function consumeStudyGroupCache(fetcher: () => Promise<any[]>): Promise<any[]> {
  // 캐시 데이터가 있으면 즉시 반환 후 캐시 무효화 (다음 학습은 새로 fetch)
  if (_data) {
    const data = _data;
    _data = null;
    _fetchedAt = 0;
    return data;
  }
  // 진행 중인 fetch가 있으면 그 결과 사용
  if (_promise) {
    const data = await _promise;
    _data = null;
    _fetchedAt = 0;
    return data;
  }
  // 캐시 없으면 직접 fetch
  return fetcher();
}
