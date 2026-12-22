// One reminder cycle for the complete pending-review queue, never one cycle per alarm.
(() => {
  if (window.AlarmReminderSound) return;
  const intervalMs = 10000, clockKey = 'global-alarm-sound-clock-v1';
  window.AlarmReminderSound = {create({getPending, onStateChange = () => {}}) {
    let context, timer, destroyed = false, busy = false, lastLocal = -Infinity;
    const tones = new Set();
    let state = 'locked';
    const setState = next => {if (state !== next) {state = next; onStateChange(next);}};
    const stop = () => {for (const oscillator of tones) {try {oscillator.stop();} catch {}} tones.clear();};
    const pending = () => !destroyed && getPending().length > 0;
    const readLast = () => {try {const value = Number(localStorage.getItem(clockKey));return Number.isFinite(value) ? Math.max(value, lastLocal) : lastLocal;} catch {return lastLocal;}};
    const play = () => {
      if (!context || context.state !== 'running' || !pending()) return false;
      const start = context.currentTime;
      // A single short, three-note alarm sound. No changes to system volume.
      for (let index = 0; index < 3; index++) {
        const oscillator = context.createOscillator(), gain = context.createGain();
        oscillator.type = 'sine'; oscillator.frequency.value = index % 2 ? 660 : 880;
        gain.gain.setValueAtTime(0, start + index * .26);
        gain.gain.linearRampToValueAtTime(.14, start + index * .26 + .025);
        gain.gain.linearRampToValueAtTime(0, start + index * .26 + .20);
        oscillator.connect(gain); gain.connect(context.destination);
        tones.add(oscillator); oscillator.onended = () => {tones.delete(oscillator); oscillator.disconnect(); gain.disconnect();};
        oscillator.start(start + index * .26); oscillator.stop(start + index * .26 + .22);
      }
      return true;
    };
    const attempt = async () => {
      if (busy || destroyed) return;
      if (!pending()) {stop(); return;}
      if (!context || context.state !== 'running') {setState(state === 'unsupported' ? state : 'locked');return;}
      busy = true;
      const cycle = () => {
        if (destroyed || !pending() || context.state !== 'running') return;
        const now = Date.now(), previous = readLast();
        if (previous <= now && now - previous < intervalMs) return;
        if (!play()) return;
        lastLocal = now;
        try {localStorage.setItem(clockKey, String(now));} catch {}
      };
      try {
        // The shared timestamp and origin lock prevent multiple tabs from stacking sounds.
        if (navigator.locks?.request) await navigator.locks.request('phzwy-alarm-sound', {ifAvailable:true}, lock => {if (lock) cycle();});
        else cycle();
      } catch {setState('locked');}
      finally {busy = false;}
    };
    const unlock = () => {
      if (destroyed) return;
      const Audio = window.AudioContext || window.webkitAudioContext;
      if (!Audio) {setState('unsupported');return;}
      try {
        context ||= new Audio();
        // Called directly from a trusted user gesture to satisfy browser autoplay rules.
        Promise.resolve(context.resume()).then(() => {if (destroyed) return;setState(context.state === 'running' ? 'ready' : 'locked');return attempt();}).catch(() => setState('locked'));
      } catch {setState('locked');}
    };
    document.addEventListener('pointerdown', unlock, true);
    document.addEventListener('keydown', unlock, true);
    const storage = event => {if (event.key === 'global-alarm-center-v1' || event.key === null) attempt();};
    window.addEventListener('storage', storage);
    timer = setInterval(attempt, 1000);
    attempt();
    return {refresh:attempt, unlock, getState:() => state, destroy() {
      destroyed = true;clearInterval(timer);stop();
      document.removeEventListener('pointerdown', unlock, true);document.removeEventListener('keydown', unlock, true);window.removeEventListener('storage', storage);
      if (context) context.close().catch(() => {});
    }};
  }};
})();
