import React from 'react';
import { View, TouchableOpacity, ViewStyle } from 'react-native';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { tw } from '../lib/tailwind';

interface CardProps {
  children: React.ReactNode;
  style?: ViewStyle | ViewStyle[];
  className?: string;
  onClick?: () => void;
  delay?: number;
}

export function Card({ children, style, className = '', onClick, delay = 0 }: CardProps) {
  const isInteractive = !!onClick;
  
  const content = (
    <Animated.View
      entering={FadeInDown.delay(delay * 1000).springify().damping(15)}
      style={[
        tw`bg-white rounded-2xl p-4`,
        {
          shadowColor: '#F8BBD0',
          shadowOffset: { width: 0, height: 4 },
          shadowOpacity: 0.15,
          shadowRadius: 10,
          elevation: 5,
        },
        className ? tw`${className}` : {},
        style,
      ]}
    >
      {children}
    </Animated.View>
  );

  if (isInteractive) {
    return (
      <TouchableOpacity activeOpacity={0.8} onPress={onClick}>
        {content}
      </TouchableOpacity>
    );
  }

  return content;
}
