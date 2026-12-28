/**
 * Rappels quotidiens + bannières in-app.
 * Limitation connue : sans backend, les notifications ne se déclenchent
 * que quand l'app est ouverte. La bannière in-app, elle, marche toujours.
 */

export const REMINDERS_STORAGE_KEY = 'cdm_reminders_v1';
export const STREAK_DISMISS_KEY = 'cdm_streak_dismiss_v1';

export function defaultReminderSettings() {
  return { enabled: false, hour: 18 };
}

export function loadReminderSettings() {
  try {
    const raw = localStorage.getItem(REMINDERS_STORAGE_KEY);
    if (!raw) return defaultReminderSettings();
    return { ...defaultReminderSettings(), ...JSON.parse(raw) };
  } catch {
    return defaultReminderSettings();
  }
}

export function saveReminderSettings(settings) {
  try {
    localStorage.setItem(REMINDERS_STORAGE_KEY, JSON.stringify(settings));
  } catch (e) {
    console.error('Save reminder settings failed:', e);
  }
}

export function getNotificationSupport() {
  if (typeof window === 'undefined' || !('Notification' in window)) return 'unsupported';
  return Notification.permission;
}

export async function requestNotificationPermission() {
  if (typeof window === 'undefined' || !('Notification' in window)) return 'unsupported';
  if (Notification.permission === 'granted') return 'granted';
  if (Notification.permission === 'denied') return 'denied';
  try {
    return await Notification.requestPermission();
  } catch {
    return 'denied';
  }
}

export function showReminderNotification(title, body) {
  if (typeof window === 'undefined' || !('Notification' in window)) return false;
  if (Notification.permission !== 'granted') return false;
  try {
    new Notification(title, {
      body,
      icon: '/pwa-icon.svg',
      badge: '/pwa-icon.svg',
      tag: 'cdm-daily-reminder',
      renotify: true
    });
    return true;
  } catch (e) {
    console.error('Notification error:', e);
    return false;
  }
}

export function msUntilNextTime(hour, minute = 0) {
  const now = new Date();
  const target = new Date();
  target.setHours(hour, minute, 0, 0);
  if (target <= now) target.setDate(target.getDate() + 1);
  return target.getTime() - now.getTime();
}

let activeTimerId = null;

export function cancelActiveReminder() {
  if (activeTimerId !== null) {
    clearTimeout(activeTimerId);
    activeTimerId = null;
  }
}

export function scheduleFromSettings() {
  cancelActiveReminder();
  const settings = loadReminderSettings();
  if (!settings.enabled) return;
  if (typeof Notification === 'undefined' || Notification.permission !== 'granted') return;

  const delay = msUntilNextTime(settings.hour, 0);
  activeTimerId = setTimeout(() => {
    showReminderNotification(
      '🍳 Cuisine du Monde',
      "C'est l'heure de cuisiner ! Que prépare-t-on ce soir ?"
    );
    scheduleFromSettings();
  }, delay);
}

export function shouldShowStreakWarning(streak, dateKey) {
  if (!streak || streak.current <= 0) return false;
  if (!streak.lastCookDate) return false;
  if (streak.lastCookDate === dateKey) return false;
  try {
    const dismissed = localStorage.getItem(STREAK_DISMISS_KEY);
    if (dismissed === dateKey) return false;
  } catch {}
  return true;
}

export function dismissStreakWarning(dateKey) {
  try {
    localStorage.setItem(STREAK_DISMISS_KEY, dateKey);
  } catch {}
}
