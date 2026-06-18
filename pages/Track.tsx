import React, { useState } from 'react';
import { View, Text, ScrollView, TextInput, TouchableOpacity, Dimensions } from 'react-native';
import Animated, { FadeInUp } from 'react-native-reanimated';
import { LineChart } from 'react-native-chart-kit';
import { Card } from '../components/Card';
import { tw } from '../lib/tailwind';

const emojis = [
  { emoji: '😊', label: 'Great' },
  { emoji: '😐', label: 'Okay' },
  { emoji: '😢', label: 'Sad' },
  { emoji: '😰', label: 'Anxious' },
  { emoji: '🤢', label: 'Sick' },
];

const symptomsList = [
  'Nausea', 'Headache', 'Swelling', 'Back pain', 'Fatigue', 'Cramps'
];

export function Track() {
  const [selectedMood, setSelectedMood] = useState<number | null>(0);
  const [selectedSymptoms, setSelectedSymptoms] = useState<string[]>(['Fatigue']);

  const toggleSymptom = (symptom: string) => {
    setSelectedSymptoms((prev) =>
      prev.includes(symptom)
        ? prev.filter((s) => s !== symptom)
        : [...prev, symptom],
    );
  };

  return (
    <ScrollView contentContainerStyle={tw`p-6 pb-28`} showsVerticalScrollIndicator={false}>
      <Animated.View entering={FadeInUp.delay(100).springify()}>
        
        <Card className="mb-6 space-y-4">
          <Text style={tw`font-semibold text-text-primary mb-4`}>Vitals</Text>

          <View style={tw`flex-row justify-between`}>
            <View style={tw`w-[48%]`}>
              <Text style={tw`text-xs font-medium text-text-secondary mb-2`}>Blood Pressure</Text>
              <View style={tw`flex-row items-center`}>
                <TextInput
                  placeholder="120"
                  keyboardType="numeric"
                  style={tw`flex-1 bg-app-bg border border-primary/20 rounded-xl px-3 py-2 text-center text-text-primary`}
                />
                <Text style={tw`text-text-muted mx-1`}>/</Text>
                <TextInput
                  placeholder="80"
                  keyboardType="numeric"
                  style={tw`flex-1 bg-app-bg border border-primary/20 rounded-xl px-3 py-2 text-center text-text-primary`}
                />
              </View>
            </View>
            
            <View style={tw`w-[48%]`}>
              <Text style={tw`text-xs font-medium text-text-secondary mb-2`}>Weight (kg)</Text>
              <TextInput
                placeholder="68.0"
                keyboardType="numeric"
                style={tw`w-full bg-app-bg border border-primary/20 rounded-xl px-3 py-2 text-center text-text-primary`}
              />
            </View>
          </View>
        </Card>

        <Card className="mb-6">
          <Text style={tw`font-semibold text-text-primary mb-4`}>How are you feeling?</Text>
          <View style={tw`flex-row justify-between items-center px-1`}>
            {emojis.map((item, idx) => (
              <TouchableOpacity
                key={idx}
                onPress={() => setSelectedMood(idx)}
                activeOpacity={0.7}
                style={[
                  tw`flex-col items-center p-2 rounded-xl`,
                  selectedMood === idx ? tw`bg-primary/20` : tw`opacity-50`
                ]}
              >
                <Text style={tw`text-3xl mb-1`}>{item.emoji}</Text>
                <Text style={tw`text-[10px] font-medium ${selectedMood === idx ? 'text-primary-dark' : 'text-text-muted'}`}>
                  {item.label}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </Card>

        <Card className="mb-6">
          <Text style={tw`font-semibold text-text-primary mb-4`}>Symptoms</Text>
          <View style={tw`flex-row flex-wrap`}>
            {symptomsList.map((symptom) => {
              const isSelected = selectedSymptoms.includes(symptom);
              return (
                <TouchableOpacity
                  key={symptom}
                  onPress={() => toggleSymptom(symptom)}
                  style={[
                    tw`px-4 py-2 rounded-full mr-2 mb-2 border`,
                    isSelected 
                      ? tw`bg-secondary-dark border-secondary-dark` 
                      : tw`bg-app-bg border-secondary/30`
                  ]}
                >
                  <Text style={tw`text-sm font-medium ${isSelected ? 'text-white' : 'text-text-secondary'}`}>
                    {symptom}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>
        </Card>

        <TouchableOpacity
          activeOpacity={0.8}
          style={[
            tw`w-full bg-primary-dark rounded-2xl py-4 items-center mb-8`,
            {
              shadowColor: '#F8BBD0',
              shadowOffset: { width: 0, height: 4 },
              shadowOpacity: 0.3,
              shadowRadius: 10,
              elevation: 5,
            }
          ]}
        >
          <Text style={tw`text-white font-semibold text-base`}>Save Entry</Text>
        </TouchableOpacity>

        <View>
          <Text style={tw`font-semibold text-text-primary mb-4 px-2`}>Weekly Trends (Weight)</Text>
          <Card className="pt-6 pb-2 items-center">
            <LineChart
              data={{
                labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
                datasets: [
                  {
                    data: [67.5, 67.6, 67.6, 67.8, 67.9, 68.0, 68.0],
                  },
                ],
              }}
              width={Dimensions.get('window').width - 80} // from react-native
              height={220}
              yAxisSuffix="kg"
              yAxisInterval={1}
              chartConfig={{
                backgroundColor: '#fff',
                backgroundGradientFrom: '#fff',
                backgroundGradientTo: '#fff',
                decimalPlaces: 1,
                color: (opacity = 1) => `rgba(244, 143, 177, ${opacity})`,
                labelColor: (opacity = 1) => `rgba(161, 136, 127, ${opacity})`,
                style: {
                  borderRadius: 16,
                },
                propsForDots: {
                  r: '4',
                  strokeWidth: '2',
                  stroke: '#fff',
                },
              }}
              bezier
              style={{
                marginVertical: 8,
                borderRadius: 16,
              }}
            />
          </Card>
        </View>

      </Animated.View>
    </ScrollView>
  );
}
