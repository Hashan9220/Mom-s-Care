import React from 'react';
import { View, Text, TouchableOpacity, SafeAreaView, Platform, StatusBar } from 'react-native';
import { Phone } from 'lucide-react-native';
import { tw } from '../lib/tailwind';

interface HeaderProps {
  setScreen: (screen: string) => void;
  currentScreen: string;
}

export function Header({ setScreen, currentScreen }: HeaderProps) {
  const getTitle = () => {
    switch (currentScreen) {
      case 'home': return 'Dashboard';
      case 'track': return 'Health Tracking';
      case 'appointments': return 'Appointments';
      case 'profile': return 'My Profile';
      case 'emergency': return 'Emergency';
      default: return '';
    }
  };

  return (
    <SafeAreaView style={tw`bg-app-bg z-30`}>
      <View style={[tw`h-16 flex-row items-center justify-between px-6 bg-app-bg`, { marginTop: Platform.OS === 'android' ? StatusBar.currentHeight : 0 }]}>
        <Text style={tw`text-lg font-semibold text-text-primary`}>{getTitle()}</Text>

        {currentScreen !== 'emergency' && (
          <TouchableOpacity
            activeOpacity={0.8}
            onPress={() => setScreen('emergency')}
            style={tw`w-10 h-10 rounded-full bg-[#EF5350]/10 items-center justify-center`}
          >
            <Phone size={20} color="#EF5350" strokeWidth={2.5} />
          </TouchableOpacity>
        )}
      </View>
    </SafeAreaView>
  );
}
