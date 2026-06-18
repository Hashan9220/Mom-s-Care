import React from 'react';
import { View, Text, ScrollView, TouchableOpacity } from 'react-native';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { Heart, Activity, Scale, Moon, Droplet, ChevronRight } from 'lucide-react-native';
import { Card } from '../components/Card';
import { ProgressRing } from '../components/ProgressRing';
import { tw } from '../lib/tailwind';

interface HomeProps {
  setScreen: (screen: string) => void;
}

export function Home({ setScreen }: HomeProps) {
  const today = new Date().toLocaleDateString('en-US', {
    weekday: 'long',
    month: 'short',
    day: 'numeric',
  });

  return (
    <ScrollView contentContainerStyle={tw`p-6 pb-28`} showsVerticalScrollIndicator={false}>
      <Animated.View entering={FadeInDown.delay(100).springify()}>
        <Text style={tw`text-text-muted text-sm font-medium mb-1`}>{today}</Text>
        <Text style={tw`text-2xl font-bold text-text-primary mb-6`}>Good morning, Sarah 🌸</Text>
      </Animated.View>

      <Card className="flex-col items-center py-8 mb-6" delay={0.1}>
        <ProgressRing progress={60} size={220} strokeWidth={18}>
          <Text style={tw`text-text-muted text-sm font-medium`}>Trimester 2</Text>
          <Text style={tw`text-4xl font-bold text-text-primary my-1`}>Week 24</Text>
          <Text style={tw`text-text-secondary text-sm`}>of 40</Text>
        </ProgressRing>
        <View style={tw`mt-6 px-4 bg-primary/10 py-3 rounded-2xl w-full`}>
          <Text style={tw`text-text-primary font-medium text-sm text-center`}>
            Your baby is the size of a cantaloupe 🍈
          </Text>
        </View>
      </Card>

      <View style={tw`flex-row flex-wrap justify-between w-full mb-6`}>
        {/* Heart Rate */}
        <View style={tw`w-[48%] mb-4`}>
          <Card delay={0.2} className="flex-col pb-6">
            <View style={tw`flex-row items-center mb-3`}>
              <View style={tw`w-8 h-8 rounded-full bg-primary/20 items-center justify-center mr-2`}>
                <Heart size={16} color={tw.color('primary-dark') || '#000'} />
              </View>
              <Text style={tw`text-sm font-medium text-text-secondary`}>Heart Rate</Text>
            </View>
            <View style={tw`flex-row items-baseline`}>
              <Text style={tw`text-2xl font-bold text-text-primary mr-1`}>78</Text>
              <Text style={tw`text-xs text-text-muted`}>bpm</Text>
            </View>
          </Card>
        </View>

        {/* Blood Pressure */}
        <View style={tw`w-[48%] mb-4`}>
          <Card delay={0.3} className="flex-col pb-6">
            <View style={tw`flex-row items-center mb-3`}>
              <View style={tw`w-8 h-8 rounded-full bg-secondary/30 items-center justify-center mr-2`}>
                <Activity size={16} color={tw.color('secondary-dark') || '#000'} />
              </View>
              <Text style={tw`text-sm font-medium text-text-secondary`}>Blood Press.</Text>
            </View>
            <View style={tw`flex-row items-baseline`}>
              <Text style={tw`text-2xl font-bold text-text-primary mr-1`}>120/80</Text>
            </View>
          </Card>
        </View>

        {/* Weight */}
        <View style={tw`w-[48%] mb-4`}>
          <Card delay={0.4} className="flex-col pb-6">
            <View style={tw`flex-row items-center mb-3`}>
              <View style={tw`w-8 h-8 rounded-full bg-blue-100 items-center justify-center mr-2`}>
                <Scale size={16} color="#3b82f6" />
              </View>
              <Text style={tw`text-sm font-medium text-text-secondary`}>Weight</Text>
            </View>
            <View style={tw`flex-row items-baseline`}>
              <Text style={tw`text-2xl font-bold text-text-primary mr-1`}>68</Text>
              <Text style={tw`text-xs text-text-muted`}>kg</Text>
            </View>
          </Card>
        </View>

        {/* Sleep */}
        <View style={tw`w-[48%] mb-4`}>
          <Card delay={0.5} className="flex-col pb-6">
            <View style={tw`flex-row items-center mb-3`}>
              <View style={tw`w-8 h-8 rounded-full bg-indigo-100 items-center justify-center mr-2`}>
                <Moon size={16} color="#6366f1" />
              </View>
              <Text style={tw`text-sm font-medium text-text-secondary`}>Sleep</Text>
            </View>
            <View style={tw`flex-row items-baseline`}>
              <Text style={tw`text-2xl font-bold text-text-primary mr-1`}>7.5</Text>
              <Text style={tw`text-xs text-text-muted`}>hrs</Text>
            </View>
          </Card>
        </View>
      </View>

      <Card delay={0.6} className="bg-secondary/10 border-0 mb-6 flex-row items-start">
        <View style={tw`w-10 h-10 rounded-full bg-white items-center justify-center mr-4 shadow-sm`}>
          <Droplet size={20} color="#60a5fa" />
        </View>
        <View style={tw`flex-1`}>
          <Text style={tw`font-semibold text-text-primary mb-1`}>Daily Tip</Text>
          <Text style={tw`text-sm text-text-secondary leading-5`}>
            Stay hydrated! Aim for 8-10 glasses of water today to help form amniotic fluid.
          </Text>
        </View>
      </Card>

      <TouchableOpacity
        activeOpacity={0.8}
        onPress={() => setScreen('track')}
        style={[
          tw`w-full bg-primary-dark rounded-2xl py-4 flex-row items-center justify-center mb-6`,
          {
            shadowColor: '#F8BBD0',
            shadowOffset: { width: 0, height: 4 },
            shadowOpacity: 0.3,
            shadowRadius: 10,
            elevation: 5,
          }
        ]}
      >
        <Text style={tw`text-white font-semibold text-lg mr-2`}>Log Today's Health</Text>
        <ChevronRight size={20} color="white" />
      </TouchableOpacity>
    </ScrollView>
  );
}
