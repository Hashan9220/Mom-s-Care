import React, { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity } from 'react-native';
import Animated, { FadeInUp } from 'react-native-reanimated';
import { Calendar as CalendarIcon, Clock, MapPin, CheckCircle2, Circle, Plus } from 'lucide-react-native';
import { Card } from '../components/Card';
import { tw } from '../lib/tailwind';

export function Appointments() {
  const [meds, setMeds] = useState([
    { id: 1, name: 'Prenatal Vitamins', time: '9:00 AM', taken: true },
    { id: 2, name: 'Iron Supplement', time: '2:00 PM', taken: false },
  ]);

  const toggleMed = (id: number) => {
    setMeds(
      meds.map((m) => (m.id === id ? { ...m, taken: !m.taken } : m))
    );
  };

  return (
    <View style={tw`flex-1 relative`}>
      <ScrollView contentContainerStyle={tw`p-6 pb-28`} showsVerticalScrollIndicator={false}>
        <Animated.View entering={FadeInUp.delay(100).springify()}>
          
          <View style={[
            tw`bg-white rounded-2xl p-4 mb-6`,
            {
              shadowColor: '#F8BBD0',
              shadowOffset: { width: 0, height: 4 },
              shadowOpacity: 0.15,
              shadowRadius: 10,
              elevation: 5,
            }
          ]}>
            <View style={tw`flex-row justify-between items-center mb-4`}>
              <Text style={tw`font-semibold text-text-primary`}>October 2023</Text>
              <View style={tw`flex-row`}>
                <TouchableOpacity style={tw`w-8 h-8 rounded-full bg-app-bg items-center justify-center mr-2`}>
                  <Text style={tw`text-text-secondary`}>&lt;</Text>
                </TouchableOpacity>
                <TouchableOpacity style={tw`w-8 h-8 rounded-full bg-app-bg items-center justify-center`}>
                  <Text style={tw`text-text-secondary`}>&gt;</Text>
                </TouchableOpacity>
              </View>
            </View>
            
            <View style={tw`flex-row justify-between mb-2 px-1`}>
              {['S', 'M', 'T', 'W', 'T', 'F', 'S'].map((d, i) => (
                <Text key={i} style={tw`text-xs font-medium text-text-muted text-center w-8`}>
                  {d}
                </Text>
              ))}
            </View>
            
            <View style={tw`flex-row flex-wrap justify-between px-1`}>
              {Array.from({ length: 14 }).map((_, i) => {
                const day = i + 10;
                const isToday = day === 15;
                const hasAppt = day === 18;
                return (
                  <View key={i} style={tw`py-1 items-center w-8`}>
                    <View
                      style={[
                        tw`w-8 h-8 items-center justify-center rounded-full`,
                        isToday ? tw`bg-primary-dark` : hasAppt && !isToday ? tw`bg-secondary/30` : {}
                      ]}
                    >
                      <Text
                        style={[
                          tw`text-sm`,
                          isToday ? tw`text-white font-semibold` : hasAppt && !isToday ? tw`text-secondary-dark font-semibold` : tw`text-text-primary`
                        ]}
                      >
                        {day}
                      </Text>
                    </View>
                  </View>
                );
              })}
            </View>
          </View>

          <View style={tw`mb-6`}>
            <Text style={tw`font-semibold text-text-primary mb-3 px-1`}>Upcoming Visits</Text>
            
            <Card className="pl-4 mb-3" style={{ borderLeftWidth: 4, borderLeftColor: tw.color('secondary-dark') }}>
              <Text style={tw`font-semibold text-text-primary`}>Dr. Patel — Prenatal Checkup</Text>
              <View style={tw`mt-2 space-y-1`}>
                <View style={tw`flex-row items-center mb-1`}>
                  <CalendarIcon size={16} color={tw.color('secondary-dark')} style={tw`mr-2`} />
                  <Text style={tw`text-sm text-text-secondary`}>Oct 18, 2023</Text>
                </View>
                <View style={tw`flex-row items-center mb-1`}>
                  <Clock size={16} color={tw.color('secondary-dark')} style={tw`mr-2`} />
                  <Text style={tw`text-sm text-text-secondary`}>10:30 AM</Text>
                </View>
                <View style={tw`flex-row items-center`}>
                  <MapPin size={16} color={tw.color('secondary-dark')} style={tw`mr-2`} />
                  <Text style={tw`text-sm text-text-secondary`}>Women's Health Clinic, Room 3B</Text>
                </View>
              </View>
            </Card>

            <Card className="pl-4" style={{ borderLeftWidth: 4, borderLeftColor: tw.color('primary-dark') }}>
              <Text style={tw`font-semibold text-text-primary`}>20-Week Ultrasound</Text>
              <View style={tw`mt-2 space-y-1`}>
                <View style={tw`flex-row items-center mb-1`}>
                  <CalendarIcon size={16} color={tw.color('primary-dark')} style={tw`mr-2`} />
                  <Text style={tw`text-sm text-text-secondary`}>Nov 2, 2023</Text>
                </View>
                <View style={tw`flex-row items-center`}>
                  <Clock size={16} color={tw.color('primary-dark')} style={tw`mr-2`} />
                  <Text style={tw`text-sm text-text-secondary`}>2:00 PM</Text>
                </View>
              </View>
            </Card>
          </View>

          <View>
            <Text style={tw`font-semibold text-text-primary mb-3 px-1`}>Medications</Text>
            <Card className="p-2 space-y-1">
              {meds.map((med) => (
                <TouchableOpacity
                  key={med.id}
                  onPress={() => toggleMed(med.id)}
                  activeOpacity={0.7}
                  style={tw`flex-row items-center justify-between p-3 rounded-xl`}
                >
                  <View style={tw`flex-row items-center`}>
                    {med.taken ? (
                      <CheckCircle2 size={24} color={tw.color('status-success') || '#81C784'} style={tw`mr-3`} />
                    ) : (
                      <Circle size={24} color={tw.color('text-muted') || '#A1887F'} style={tw`mr-3`} />
                    )}
                    <View>
                      <Text style={[tw`font-medium`, med.taken ? tw`text-text-muted line-through` : tw`text-text-primary`]}>
                        {med.name}
                      </Text>
                      <Text style={tw`text-xs text-text-secondary mt-0.5`}>{med.time}</Text>
                    </View>
                  </View>
                </TouchableOpacity>
              ))}
            </Card>
          </View>

        </Animated.View>
      </ScrollView>

      {/* FAB */}
      <TouchableOpacity
        activeOpacity={0.8}
        style={[
          tw`absolute bottom-24 right-6 w-14 h-14 bg-primary-dark rounded-full items-center justify-center z-20`,
          {
            shadowColor: '#000',
            shadowOffset: { width: 0, height: 4 },
            shadowOpacity: 0.3,
            shadowRadius: 4,
            elevation: 8,
          }
        ]}
      >
        <Plus size={24} color="white" />
      </TouchableOpacity>
    </View>
  );
}
