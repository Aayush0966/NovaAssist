import { useEffect, useRef } from 'react';
import { AccessibilityInfo, Animated, StyleSheet } from 'react-native';
import { color, motion, radius, size } from '../tokens';

/** Grey placeholder card that pulses while content loads (static when reduce motion is on). */
export function SkeletonCard({ delay = 0 }: { delay?: number }) {
  const o = useRef(new Animated.Value(0.5)).current;

  useEffect(() => {
    const loop = Animated.loop(
      Animated.sequence([
        Animated.delay(delay),
        Animated.timing(o, { toValue: 1, duration: motion.shimmerMs, useNativeDriver: true }),
        Animated.timing(o, { toValue: 0.5, duration: motion.shimmerMs, useNativeDriver: true }),
      ]),
    );
    let live = true;
    AccessibilityInfo.isReduceMotionEnabled().then((reduce) => live && !reduce && loop.start());
    return () => {
      live = false;
      loop.stop();
    };
  }, [delay, o]);

  return <Animated.View style={[styles.card, { opacity: o }]} />;
}

const styles = StyleSheet.create({
  card: { height: size.skeletonHeight, borderRadius: radius.md, backgroundColor: color.surface2 },
});
