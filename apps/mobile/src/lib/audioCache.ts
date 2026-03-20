import * as FileSystem from 'expo-file-system';

const CACHE_DIR = `${FileSystem.cacheDirectory}audio/`;

export async function ensureCacheDirExists() {
  const dirInfo = await FileSystem.getInfoAsync(CACHE_DIR);
  if (!dirInfo.exists) {
    await FileSystem.makeDirectoryAsync(CACHE_DIR, { intermediates: true });
  }
}

export async function getCachedAudioUri(url: string): Promise<string> {
  // 웹 버전에서는 Caching 미지원 (단순 URL 반환)
  if (typeof document !== 'undefined') return url;

  await ensureCacheDirExists();

  // URL에서 파일명 추출 (Supabase storage URL 구조 고려)
  const filename = url.split('/').pop()?.split('?')[0] || `audio_${Date.now()}.mp3`;
  const fileUri = `${CACHE_DIR}${filename}`;

  const fileInfo = await FileSystem.getInfoAsync(fileUri);
  if (fileInfo.exists) {
    return fileUri;
  }

  // 로컬에 없으면 다운로드
  try {
    const { uri } = await FileSystem.downloadAsync(url, fileUri);
    return uri;
  } catch (error) {
    console.error('Audio cache download failed:', error);
    return url; // 실패시 원본 URL 반환
  }
}

export async function clearAudioCache() {
  if (typeof document !== 'undefined') return;
  const dirInfo = await FileSystem.getInfoAsync(CACHE_DIR);
  if (dirInfo.exists) {
    await FileSystem.deleteAsync(CACHE_DIR, { idempotent: true });
  }
}
