// Short synthesized cues share one context and need no audio downloads.
const coffeeSound = (() => {
  let context;

  function tone(start, frequency, endFrequency, duration, volume, type) {
    const oscillator = context.createOscillator();
    const gain = context.createGain();
    oscillator.type = type;
    oscillator.frequency.setValueAtTime(frequency, start);
    oscillator.frequency.exponentialRampToValueAtTime(endFrequency, start + duration);
    gain.gain.setValueAtTime(0.0001, start);
    gain.gain.exponentialRampToValueAtTime(volume, start + 0.008);
    gain.gain.exponentialRampToValueAtTime(0.0001, start + duration);
    oscillator.connect(gain).connect(context.destination);
    oscillator.start(start);
    oscillator.stop(start + duration);
    oscillator.onended = () => {
      oscillator.disconnect();
      gain.disconnect();
    };
  }

  function click() {
    const Audio = window.AudioContext || window.webkitAudioContext;
    if (!Audio) return;
    try {
      context ??= new Audio();
      if (context.state !== 'running') context.resume().catch(() => {});
      tone(context.currentTime + 0.008, 660, 410, 0.075, 0.065, 'triangle');
    } catch {
      // The game can still run when sound is blocked by the browser.
    }
  }

  function sale() {
    if (context?.state !== 'running') return;
    const now = context.currentTime + 0.008;
    tone(now, 830.6, 830.6, 0.17, 0.080, 'sine');
    tone(now + 0.046, 1244.5, 1244.5, 0.24, 0.060, 'sine');
    tone(now + 0.046, 2489, 2489, 0.105, 0.014, 'sine');
  }

  return { click, sale };
})();
