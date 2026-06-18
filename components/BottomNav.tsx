import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { Home, Activity, Calendar, User } from 'lucide-react-native';
import Animated, { FadeInUp } from 'react-native-reanimated';
import { tw } from '../lib/tailwind';

interface BottomNavProps {
  currentScreen: string;
  setScreen: (screen: string) => void;
}

export function BottomNav({ currentScreen, setScreen }: BottomNavProps) {
  const tabs = [
    { id: 'home', icon: Home, label: 'Home' },
    { id: 'track', icon: Activity, label: 'Track' },
    { id: 'appointments', icon: Calendar, label: 'Visits' },
    { id: 'profile', icon: User, label: 'Profile' },
  ];

  return (
    <View style={[
      tw`absolute bottom-0 left-0 right-0 h-20 bg-white flex-row justify-around items-center px-2 pb-4 z-40 rounded-t-3xl`,
      {
        shadowColor: '#F8BBD0',
        shadowOffset: { width: 0, height: -4 },
        shadowOpacity: 0.15,
        shadowRadius: 10,
        elevation: 10,
      }
    ]}>
      {tabs.map((tab) => {
        const isActive = currentScreen === tab.id;
        const Icon = tab.icon;
        
        return (
          <TouchableOpacity
            key={tab.id}
            onPress={() => setScreen(tab.id)}
            style={tw`relative flex-col items-center justify-center w-16 h-14`}
            activeOpacity={0.7}
          >
            {isActive && (
              <Animated.View
                entering={FadeInUp.springify().damping(15)}
                style={tw`absolute top-0 w-8 h-1 bg-primary-dark rounded-b-full`}
              />
            )}
            <Icon
              size={24}
              color={isActive ? tw.color('primary-dark') : tw.color('text-muted')}
              strokeWidth={isActive ? 2.5 : 2}
              style={tw`mt-1`}
            />
            <Text
              style={tw`text-[10px] mt-1 font-medium ${isActive ? 'text-primary-dark' : 'text-text-muted'}`}
            >
              {tab.label}
            </Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
}
