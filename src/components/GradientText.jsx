import { useState, useCallback, useEffect, useRef, useMemo } from 'react';
import { motion, useMotionValue, useAnimationFrame, useTransform } from 'motion/react';
import './GradientText.css';

export default function GradientText({
  children,
  className = '',
  colors = ['#5227FF', '#FF9FFC', '#B19EEF'],
  animationSpeed = 8,
  showBorder = false,
  direction = 'horizontal',
  pauseOnHover = false,
  interactiveLetters = false,
  wholeWordHover = false,
  solidAtRest = null,
  letterHoverWeight = 800,
  letterBaseWeight = 650,
  yoyo = true
}) {
  const [isPaused, setIsPaused] = useState(false);
  const [hoveredLetter, setHoveredLetter] = useState(null);
  const progress = useMotionValue(0);
  const elapsedRef = useRef(0);
  const lastTimeRef = useRef(null);

  const animationDuration = animationSpeed * 1000;

  const textLabel = typeof children === 'string' ? children : null;
  const letters = useMemo(() => {
    if (wholeWordHover || !interactiveLetters || !textLabel) return null;
    return textLabel.split('');
  }, [wholeWordHover, interactiveLetters, textLabel]);

  const letterWordGroups = useMemo(() => {
    if (!letters || !textLabel) return null;
    const groups = [];
    let word = [];
    for (let index = 0; index < textLabel.length; index += 1) {
      const char = textLabel[index];
      if (char === ' ') {
        if (word.length > 0) {
          groups.push({ type: 'word', chars: word });
          word = [];
        }
        groups.push({ type: 'space', index });
      } else {
        word.push({ char, index });
      }
    }
    if (word.length > 0) groups.push({ type: 'word', chars: word });
    return groups;
  }, [letters, textLabel]);

  useAnimationFrame(time => {
    if (solidAtRest || isPaused) {
      lastTimeRef.current = null;
      return;
    }

    if (lastTimeRef.current === null) {
      lastTimeRef.current = time;
      return;
    }

    const deltaTime = time - lastTimeRef.current;
    lastTimeRef.current = time;
    elapsedRef.current += deltaTime;

    if (yoyo) {
      const fullCycle = animationDuration * 2;
      const cycleTime = elapsedRef.current % fullCycle;

      if (cycleTime < animationDuration) {
        progress.set((cycleTime / animationDuration) * 100);
      } else {
        progress.set(100 - ((cycleTime - animationDuration) / animationDuration) * 100);
      }
    } else {
      progress.set((elapsedRef.current / animationDuration) * 100);
    }
  });

  useEffect(() => {
    elapsedRef.current = 0;
    progress.set(0);
  }, [animationSpeed, progress, yoyo]);

  const backgroundPosition = useTransform(progress, p => {
    if (direction === 'horizontal') {
      return `${p}% 50%`;
    }
    if (direction === 'vertical') {
      return `50% ${p}%`;
    }
    return `${p}% 50%`;
  });

  const handleMouseEnter = useCallback(() => {
    if (pauseOnHover) setIsPaused(true);
  }, [pauseOnHover]);

  const handleMouseLeave = useCallback(() => {
    if (pauseOnHover) setIsPaused(false);
    setHoveredLetter(null);
  }, [pauseOnHover]);

  const handleLetterEnter = useCallback(index => {
    setHoveredLetter(index);
    if (pauseOnHover) setIsPaused(true);
  }, [pauseOnHover]);

  const handleLetterLeave = useCallback(() => {
    setHoveredLetter(null);
    if (pauseOnHover) setIsPaused(false);
  }, [pauseOnHover]);

  const gradientAngle =
    direction === 'horizontal' ? 'to right' : direction === 'vertical' ? 'to bottom' : 'to bottom right';
  const gradientColors = [...colors, colors[0]].join(', ');

  const gradientPaint = {
    backgroundImage: `linear-gradient(${gradientAngle}, ${gradientColors})`,
    backgroundSize: direction === 'horizontal' ? '300% 100%' : direction === 'vertical' ? '100% 300%' : '300% 300%',
    backgroundRepeat: 'repeat'
  };

  const textFillStyle = {
    ...gradientPaint,
    backgroundPosition,
    WebkitBackgroundClip: 'text',
    backgroundClip: 'text',
    color: 'transparent'
  };

  const letterGradientStyle = {
    ...gradientPaint,
    backgroundPosition,
    WebkitBackgroundClip: 'text',
    backgroundClip: 'text',
    color: 'transparent',
    fontVariationSettings: `"wght" ${letterBaseWeight}`
  };

  const letterHoverStyle = {
    fontVariationSettings: `"wght" ${letterHoverWeight}`
  };

  const wordAtRestStyle = solidAtRest
    ? {
        color: solidAtRest,
        fontVariationSettings: `"wght" ${letterBaseWeight}`
      }
    : {
        ...textFillStyle,
        fontVariationSettings: `"wght" ${letterBaseWeight}`
      };

  return (
    <motion.div
      className={`animated-gradient-text${letters ? ' animated-gradient-text--letters' : ''}${wholeWordHover && textLabel ? ' animated-gradient-text--word-hover' : ''} ${showBorder ? 'with-border' : ''} ${className}`}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      {showBorder && <motion.div className="gradient-overlay" style={{ ...gradientPaint, backgroundPosition }} />}
      {letters && letterWordGroups ? (
        <motion.div
          className="text-content text-content--letters"
          aria-label={textLabel}
          role="text"
        >
          {letterWordGroups.map((group, groupIndex) => {
            if (group.type === 'space') {
              return (
                <span
                  key={`space-${group.index}`}
                  className="gradient-text-letter-space"
                  aria-hidden
                >
                  {'\u00A0'}
                </span>
              );
            }

            return (
              <span key={`word-${groupIndex}`} className="gradient-text-letter-word">
                {group.chars.map(({ char, index }) => {
                  const hovered = hoveredLetter === index;
                  return (
                    <motion.span
                      key={`${index}-${char}`}
                      className={`gradient-text-letter${hovered ? ' gradient-text-letter--hover' : ''}`}
                      style={hovered ? letterHoverStyle : letterGradientStyle}
                      onMouseEnter={() => handleLetterEnter(index)}
                      onMouseLeave={handleLetterLeave}
                      aria-hidden
                    >
                      {hovered ? (
                        <>
                          <span className="gradient-text-letter-glow" aria-hidden>
                            {char}
                          </span>
                          <span className="gradient-text-letter-face">{char}</span>
                        </>
                      ) : (
                        char
                      )}
                    </motion.span>
                  );
                })}
              </span>
            );
          })}
        </motion.div>
      ) : wholeWordHover && textLabel ? (
        <motion.div className="text-content text-content--word-hover" aria-label={textLabel} role="text">
          <span className="gradient-text-word" aria-hidden>
            <span className="gradient-text-word-at-rest" style={wordAtRestStyle}>
              {textLabel}
            </span>
            <span className="gradient-text-word-hover-layer" aria-hidden>
              <span className="gradient-text-word-glow">{textLabel}</span>
              <span className="gradient-text-letter-face">{textLabel}</span>
            </span>
          </span>
        </motion.div>
      ) : (
        <motion.div className="text-content" style={textFillStyle}>
          {children}
        </motion.div>
      )}
    </motion.div>
  );
}