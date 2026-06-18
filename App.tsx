import React, { useState } from 'react';
import { View, SafeAreaView, StatusBar, StyleSheet } from 'react-native';
import { Onboarding } from './pages/Onboarding';
import { Home } from './pages/Home';
import { Track } from './pages/Track';
import { Appointments } from './pages/Appointments';
import { Emergency } from './pages/Emergency';
import { Profile } from './pages/Profile';
import { BottomNav } from './components/BottomNav';
import { Header } from './components/Header';
import { tw } from './lib/tailwind';

export default function App() {
  const [screen, setScreen] = useState('onboarding');

  const renderScreen = () => {
    switch (screen) {
      case 'onboarding': return <Onboarding onComplete={() => setScreen('home')} />;
      case 'home': return <Home setScreen={setScreen} />;
      case 'track': return <Track />;
      case 'appointments': return <Appointments />;
      case 'emergency': return <Emergency setScreen={setScreen} />;
      case 'profile': return <Profile />;
      default: return <Home setScreen={setScreen} />;
    }
  };

  const showNavAndHeader = screen !== 'onboarding';

  return (
    <SafeAreaView style={[tw`flex-1 bg-app-bg`, StyleSheet.absoluteFill]}>
      <StatusBar barStyle="dark-content" backgroundColor={tw.color('app-bg')} />
      <View style={tw`flex-1 bg-app-bg relative`}>
        {showNavAndHeader && <Header currentScreen={screen} setScreen={setScreen} />}
        
        <View style={tw`flex-1 relative`}>
          {renderScreen()}
        </View>

        {showNavAndHeader && screen !== 'emergency' && (
          <BottomNav currentScreen={screen} setScreen={setScreen} />
        )}
      </View>
    </SafeAreaView>
  );
}
