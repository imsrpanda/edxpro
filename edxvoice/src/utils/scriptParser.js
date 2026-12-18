/**
 * Structure of a parsed segment:
 * - Speech segment: { type: 'speech', text: string, emotion: string, speed: number }
 * - Pause segment: { type: 'pause', duration: number }
 */

/**
 * Parses mixed TTS script text containing tags like:
 * [pause:1s], [pause:500ms], [emotion:excited], [emotion:calm], [speed:1.2x]
 *
 * @param {string} text - Raw input text from the script editor
 * @param {string} defaultEmotion - Initial emotion (default: 'neutral')
 * @param {number} defaultSpeed - Initial speed multiplier (default: 1.0)
 * @returns {Array<{ type: 'speech' | 'pause', text?: string, duration?: number, emotion?: string, speed?: number }>}
 */
export function parseScript(text, defaultEmotion = 'neutral', defaultSpeed = 1.0) {
  if (!text || typeof text !== 'string') {
    return [];
  }

  // Regex matching supported inline control tags:
  // e.g. [pause:1.5s], [pause:500ms], [emotion:excited], [speed:1.2x]
  const tagRegex = /\[(pause|emotion|speed):([a-zA-Z0-9._]+)\]/gi;

  const segments = [];
  let currentEmotion = defaultEmotion;
  let currentSpeed = defaultSpeed;
  let lastIndex = 0;

  let match;
  while ((match = tagRegex.exec(text)) !== null) {
    const textBefore = text.slice(lastIndex, match.index).trim();
    if (textBefore.length > 0) {
      segments.push({
        type: 'speech',
        text: textBefore,
        emotion: currentEmotion,
        speed: currentSpeed,
      });
    }

    const tagType = match[1].toLowerCase();
    const tagVal = match[2].toLowerCase();

    if (tagType === 'pause') {
      let seconds = 1.0;
      if (tagVal.endsWith('ms')) {
        seconds = parseFloat(tagVal) / 1000;
      } else if (tagVal.endsWith('s')) {
        seconds = parseFloat(tagVal);
      } else {
        seconds = parseFloat(tagVal) || 1.0;
      }
      // Clamp pause to reasonable bounds (0.05s to 10s)
      const clampedSeconds = Math.max(0.05, Math.min(10.0, seconds));
      segments.push({
        type: 'pause',
        duration: clampedSeconds,
      });
    } else if (tagType === 'emotion') {
      currentEmotion = tagVal;
    } else if (tagType === 'speed') {
      const spd = parseFloat(tagVal.replace('x', ''));
      if (!isNaN(spd) && spd > 0) {
        currentSpeed = Math.max(0.5, Math.min(2.0, spd));
      }
    }

    lastIndex = tagRegex.lastIndex;
  }

  const textAfter = text.slice(lastIndex).trim();
  if (textAfter.length > 0) {
    segments.push({
      type: 'speech',
      text: textAfter,
      emotion: currentEmotion,
      speed: currentSpeed,
    });
  }

  return segments;
}

/**
 * Strips all inline tags from the script, leaving clean plain text.
 * Useful for character counting, plain reading or standard TTS fallbacks.
 *
 * @param {string} text - Raw script
 * @returns {string} Plain text without [tag:...]
 */
export function stripScriptTags(text) {
  if (!text) return '';
  return text.replace(/\[(pause|emotion|speed):([a-zA-Z0-9._]+)\]/gi, '').replace(/\s+/g, ' ').trim();
}

/**
 * Estimates speech duration in seconds based on word count and pauses.
 *
 * @param {Array<{ type: string, text?: string, duration?: number }>} segments
 * @param {number} baseSpeed - Speed multiplier
 * @returns {number} Estimated total duration in seconds
 */
export function estimateDuration(segments, baseSpeed = 1.0) {
  let seconds = 0;
  for (const seg of segments) {
    if (seg.type === 'pause') {
      seconds += seg.duration || 1.0;
    } else if (seg.type === 'speech' && seg.text) {
      // Average speaking rate: ~150 words per minute = 2.5 words/sec
      const words = seg.text.trim().split(/\s+/).filter(Boolean).length;
      const speed = seg.speed || baseSpeed || 1.0;
      seconds += (words / 2.5) / speed;
    }
  }
  return Math.max(1, Math.round(seconds * 10) / 10);
}
