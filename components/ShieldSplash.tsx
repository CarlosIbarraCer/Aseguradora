import React, { useEffect, useRef } from 'react';
import { Animated, Easing, Text, View } from 'react-native';

const brand = 'Aegis'.split('');

export const ShieldSplash = () => {
  const pulse = useRef(new Animated.Value(0)).current;
  const scan = useRef(new Animated.Value(0)).current;
  const letters = useRef(brand.map(() => new Animated.Value(0))).current;

  useEffect(() => {
    const pulseLoop = Animated.loop(
      Animated.sequence([
        Animated.timing(pulse, { toValue: 1, duration: 1400, easing: Easing.inOut(Easing.quad), useNativeDriver: true }),
        Animated.timing(pulse, { toValue: 0, duration: 1400, easing: Easing.inOut(Easing.quad), useNativeDriver: true }),
      ])
    );
    const scanLoop = Animated.loop(
      Animated.sequence([
        Animated.timing(scan, { toValue: 1, duration: 2200, easing: Easing.inOut(Easing.cubic), useNativeDriver: true }),
        Animated.timing(scan, { toValue: 0, duration: 2200, easing: Easing.inOut(Easing.cubic), useNativeDriver: true }),
      ])
    );
    const letterLoops = letters.map((value, index) =>
      Animated.loop(
        Animated.sequence([
          Animated.delay(index * 90),
          Animated.timing(value, {
            toValue: 1,
            duration: 480,
            easing: Easing.out(Easing.cubic),
            useNativeDriver: true,
          }),
          Animated.timing(value, {
            toValue: 0,
            duration: 480,
            easing: Easing.in(Easing.cubic),
            useNativeDriver: true,
          }),
        ])
      )
    );

    pulseLoop.start();
    scanLoop.start();
    letterLoops.forEach((loop) => loop.start());

    return () => {
      pulseLoop.stop();
      scanLoop.stop();
      letterLoops.forEach((loop) => loop.stop());
    };
  }, [letters, pulse, scan]);

  return (
    <View className="flex-1 items-center justify-center bg-[#f8fbff]">
      <Animated.View
        className="absolute h-60 w-60 rounded-[40px] border border-[#b5dfff]"
        style={{
          transform: [
            {
              scale: pulse.interpolate({
                inputRange: [0, 1],
                outputRange: [0.92, 1.08],
              }),
            },
          ],
          opacity: pulse.interpolate({ inputRange: [0, 1], outputRange: [0.3, 0.8] }),
        }}
      />
      <Animated.View
        className="h-36 w-36 items-center justify-center rounded-[28px] bg-white shadow"
        style={{
          borderWidth: 2,
          borderColor: '#c8e7ff',
          transform: [
            {
              rotate: scan.interpolate({
                inputRange: [0, 1],
                outputRange: ['-4deg', '4deg'],
              }),
            },
          ],
        }}>
        <Animated.View
          className="absolute h-1 w-16 rounded-full bg-[#46b5d1]"
          style={{
            transform: [
              {
                translateY: scan.interpolate({
                  inputRange: [0, 1],
                  outputRange: [-30, 30],
                }),
              },
            ],
          }}
        />
        {brand.map((letter, index) => (
          <Animated.Text
            key={letter + index}
            className="text-4xl font-semibold tracking-wider text-[#0f4c75]"
            style={{
              opacity: letters[index].interpolate({ inputRange: [0, 1], outputRange: [0.4, 1] }),
              transform: [
                {
                  translateY: letters[index].interpolate({
                    inputRange: [0, 1],
                    outputRange: [4, -4],
                  }),
                },
              ],
            }}>
            {letter}
          </Animated.Text>
        ))}
      </Animated.View>
      <Text className="mt-6 text-xs uppercase tracking-[0.4em] text-[#5f6c80]">Secure insurance API</Text>
    </View>
  );
};
