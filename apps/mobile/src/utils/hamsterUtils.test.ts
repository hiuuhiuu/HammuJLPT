
import { getDisplayMood, isFedToday } from './hamsterUtils';

describe('hamsterUtils', () => {
  describe('getDisplayMood', () => {
    it('should return "sleepy" between 22:00 and 07:00 regardless of current mood', () => {
      expect(getDisplayMood('happy', 22)).toBe('sleepy');
      expect(getDisplayMood('excited', 23)).toBe('sleepy');
      expect(getDisplayMood('sad', 0)).toBe('sleepy');
      expect(getDisplayMood('hungry', 6)).toBe('sleepy');
    });

    it('should return original mood during day time (07:00 to 21:59)', () => {
      expect(getDisplayMood('happy', 7)).toBe('happy');
      expect(getDisplayMood('excited', 12)).toBe('excited');
      expect(getDisplayMood('sad', 21)).toBe('sad');
    });
  });

  describe('isFedToday', () => {
    it('should return false if lastFedAt is null', () => {
      expect(isFedToday(null)).toBe(false);
    });

    it('should return true if lastFedAt is today', () => {
      const today = new Date().toISOString();
      expect(isFedToday(today)).toBe(true);
    });

    it('should return false if lastFedAt is yesterday', () => {
      const yesterday = new Date();
      yesterday.setDate(yesterday.getDate() - 1);
      expect(isFedToday(yesterday.toISOString())).toBe(false);
    });
  });
});
