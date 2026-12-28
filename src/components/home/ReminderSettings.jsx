import React, { useState, useEffect } from 'react';
import { Bell, X, Clock } from 'lucide-react';
import {
  loadReminderSettings,
  saveReminderSettings,
  getNotificationSupport,
  requestNotificationPermission,
  showReminderNotification,
  scheduleFromSettings
} from '../../utils/reminders';

const HOUR_PRESETS = [
  { hour: 9, label: 'Matin', sub: '9h' },
  { hour: 12, label: 'Midi', sub: '12h' },
  { hour: 18, label: 'Soir', sub: '18h' },
  { hour: 20, label: 'Nuit', sub: '20h' }
];

export function ReminderSettings({ onClose }) {
  const [settings, setSettings] = useState(() => loadReminderSettings());
  const [permission, setPermission] = useState(() => getNotificationSupport());
  const [feedback, setFeedback] = useState(null);

  useEffect(() => {
    saveReminderSettings(settings);
    scheduleFromSettings();
  }, [settings]);

  const handleToggle = async () => {
    if (settings.enabled) {
      setSettings(s => ({ ...s, enabled: false }));
      return;
    }
    const result = await requestNotificationPermission();
    setPermission(result);
    if (result === 'granted') {
      setSettings(s => ({ ...s, enabled: true }));
      setFeedback('Rappels activés !');
      setTimeout(() => setFeedback(null), 2000);
    } else if (result === 'denied') {
      setFeedback('Permission refusée. Autorisez les notifications dans les réglages du navigateur.');
    } else if (result === 'unsupported') {
      setFeedback('Notifications non supportées sur cet appareil.');
    }
  };

  const handleTest = () => {
    if (permission !== 'granted') {
      setFeedback("Activez d'abord les rappels.");
      return;
    }
    const ok = showReminderNotification(
      '🍳 Cuisine du Monde',
      "C'est l'heure de cuisiner ! Que prépare-t-on ce soir ?"
    );
    if (ok) {
      setFeedback('Notification test envoyée !');
      setTimeout(() => setFeedback(null), 2500);
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl shadow-2xl w-full max-w-md overflow-hidden">
        <div className="flex items-center justify-between p-5 border-b border-stone-100">
          <div className="flex items-center gap-2">
            <Bell className="w-5 h-5 text-amber-600" />
            <h2 className="font-black text-stone-900">Rappels quotidiens</h2>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-xl hover:bg-stone-100"
            aria-label="Fermer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-5 space-y-4">
          <button
            onClick={handleToggle}
            className={`w-full text-left rounded-2xl p-4 border transition-all flex items-center gap-3 ${
              settings.enabled
                ? 'bg-amber-50 border-amber-300'
                : 'bg-stone-50 border-stone-200 hover:bg-stone-100'
            }`}
          >
            <div className={`p-2.5 rounded-xl ${settings.enabled ? 'bg-amber-100' : 'bg-stone-200'}`}>
              <Bell className={`w-5 h-5 ${settings.enabled ? 'text-amber-700' : 'text-stone-500'}`} />
            </div>
            <div className="flex-1">
              <div className="font-bold text-stone-900 text-sm">
                {settings.enabled ? 'Rappels activés' : 'Activer les rappels'}
              </div>
              <div className="text-[11px] text-stone-500 mt-0.5">
                {permission === 'denied' && 'Autorisez les notifications dans le navigateur'}
                {permission === 'unsupported' && 'Non supporté sur cet appareil'}
                {(permission === 'default' || permission === 'granted') &&
                  (settings.enabled ? 'Un rappel vous sera envoyé' : 'Cliquez pour activer')}
              </div>
            </div>
            <div className={`w-10 h-5 rounded-full transition-colors relative ${
              settings.enabled ? 'bg-amber-500' : 'bg-stone-300'
            }`}>
              <div className={`absolute top-0.5 w-4 h-4 rounded-full bg-white shadow transition-all ${
                settings.enabled ? 'left-5' : 'left-0.5'
              }`} />
            </div>
          </button>

          <div>
            <div className="flex items-center gap-1.5 mb-2 text-[11px] font-bold uppercase text-stone-400 tracking-wider">
              <Clock className="w-3 h-3" />
              <span>Heure du rappel</span>
            </div>
            <div className="grid grid-cols-4 gap-2">
              {HOUR_PRESETS.map(preset => {
                const isSelected = settings.hour === preset.hour;
                return (
                  <button
                    key={preset.hour}
                    onClick={() => setSettings(s => ({ ...s, hour: preset.hour }))}
                    className={`px-3 py-2 rounded-xl text-xs font-bold transition-all ${
                      isSelected
                        ? 'bg-stone-900 text-white'
                        : 'bg-stone-100 text-stone-700 hover:bg-stone-200'
                    }`}
                  >
                    <div>{preset.label}</div>
                    <div className="text-[10px] opacity-70">{preset.sub}</div>
                  </button>
                );
              })}
            </div>
          </div>

          <button
            onClick={handleTest}
            className="w-full py-2.5 rounded-2xl bg-amber-600 hover:bg-amber-700 text-white text-sm font-bold active:scale-95 transition-all"
          >
            Envoyer une notification test
          </button>

          {feedback && (
            <div className={`rounded-2xl p-3 text-xs font-semibold ${
              feedback.includes('refusée') || feedback.includes('supportées')
                ? 'bg-rose-50 text-rose-800 border border-rose-200'
                : 'bg-emerald-50 text-emerald-800 border border-emerald-200'
            }`}>
              {feedback}
            </div>
          )}

          <div className="text-[11px] text-stone-400 border-t border-stone-100 pt-3">
            <strong className="text-stone-600">ℹ️ Note :</strong> Les rappels fonctionnent tant que l'app est ouverte ou en arrière-plan. Pour des notifications même app fermée, il faudrait un serveur push (prochaine version).
          </div>
        </div>
      </div>
    </div>
  );
}
