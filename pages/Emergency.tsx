import React from 'react';
import { View, Text, ScrollView, TouchableOpacity } from 'react-native';
import Animated, { ZoomIn } from 'react-native-reanimated';
import { Phone, AlertTriangle, Info, ShieldAlert, ChevronLeft } from 'lucide-react-native';
import { Card } from '../components/Card';
import { tw } from '../lib/tailwind';

interface EmergencyProps {
  setScreen: (screen: string) => void;
}

export function Emergency({ setScreen }: EmergencyProps) {
  return (
    <View style={tw`flex-1 relative bg-red-50/50`}>
      <ScrollView contentContainerStyle={tw`p-6 pb-28`} showsVerticalScrollIndicator={false}>
        <Animated.View entering={ZoomIn.duration(300)}>
          
          <View style={tw`flex-row items-center mb-6`}>
            <TouchableOpacity
              onPress={() => setScreen('home')}
              style={[
                tw`w-10 h-10 bg-white rounded-full items-center justify-center mr-4`,
                { elevation: 2, shadowColor: '#000', shadowOpacity: 0.1, shadowRadius: 3, shadowOffset: { width: 0, height: 1 } }
              ]}
            >
              <ChevronLeft size={24} color={tw.color('text-primary')} />
            </TouchableOpacity>
            <Text style={tw`text-2xl font-bold text-text-primary`}>Emergency</Text>
          </View>

          <TouchableOpacity
            activeOpacity={0.8}
            style={[
              tw`w-full bg-accent-coral rounded-[24px] py-8 flex-col items-center justify-center mb-6`,
              {
                shadowColor: tw.color('accent-coral'),
                shadowOffset: { width: 0, height: 4 },
                shadowOpacity: 0.4,
                shadowRadius: 10,
                elevation: 8,
              }
            ]}
          >
             <Phone size={48} color="white" strokeWidth={2} style={tw`mb-3`} />
             <Text style={tw`text-xl font-bold text-white`}>Call Partner</Text>
             <Text style={tw`text-sm text-white opacity-90 mt-1`}>James • (555) 123-4567</Text>
          </TouchableOpacity>

          <Card className="border border-red-100 mb-6">
            <View style={tw`flex-row items-center mb-4`}>
              <ShieldAlert size={20} color={tw.color('accent-coral')} style={tw`mr-2`} />
              <Text style={tw`font-semibold text-text-primary`}>Medical Contacts</Text>
            </View>
            <View style={tw`space-y-4`}>
              <View style={tw`flex-row justify-between items-center pb-4 border-b border-gray-100 mb-4`}>
                <View>
                  <Text style={tw`font-medium text-text-primary`}>Dr. Patel (OBGYN)</Text>
                  <Text style={tw`text-sm text-text-secondary mt-0.5`}>(555) 987-6543</Text>
                </View>
                <TouchableOpacity style={tw`w-10 h-10 rounded-full bg-green-100 items-center justify-center`}>
                  <Phone size={20} color="#16a34a" />
                </TouchableOpacity>
              </View>
              <View style={tw`flex-row justify-between items-center`}>
                <View>
                  <Text style={tw`font-medium text-text-primary`}>City Hospital Triage</Text>
                  <Text style={tw`text-sm text-text-secondary mt-0.5`}>(555) 111-2222</Text>
                </View>
                <TouchableOpacity style={tw`w-10 h-10 rounded-full bg-green-100 items-center justify-center`}>
                  <Phone size={20} color="#16a34a" />
                </TouchableOpacity>
              </View>
            </View>
          </Card>

          <View style={tw`mb-6`}>
            <Text style={tw`font-semibold text-text-primary mb-3 px-1`}>Warning Signs</Text>
            <Card className="bg-orange-50 border-0 flex-row items-start pl-3 pr-4">
              <AlertTriangle size={20} color={tw.color('status-warning')} style={tw`mr-3 mt-1`} />
              <View style={tw`flex-1`}>
                <Text style={tw`font-medium text-orange-900`}>High Blood Pressure Detected</Text>
                <Text style={tw`text-sm text-orange-700 mt-1 leading-5`}>
                  Your last reading was 140/90. Please rest and contact your doctor if it remains high.
                </Text>
              </View>
            </Card>
          </View>

          <Card className="bg-blue-50 border-0 flex-row items-start pl-3 pr-4 mb-6">
            <Info size={20} color="#3b82f6" style={tw`mr-3 mt-1`} />
            <View style={tw`flex-1`}>
              <Text style={tw`font-medium text-blue-900`}>When to seek immediate help</Text>
              <View style={tw`mt-2 space-y-1`}>
                <Text style={tw`text-sm text-blue-800`}>• Severe abdominal pain</Text>
                <Text style={tw`text-sm text-blue-800`}>• Heavy bleeding</Text>
                <Text style={tw`text-sm text-blue-800`}>• Sudden severe swelling</Text>
                <Text style={tw`text-sm text-blue-800`}>• Decreased baby movement</Text>
              </View>
            </View>
          </Card>

          <TouchableOpacity
            activeOpacity={0.8}
            style={[
              tw`w-full bg-gray-900 rounded-2xl py-4 items-center mt-2 mb-8`,
              { shadowColor: '#000', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.3, shadowRadius: 5, elevation: 5 }
            ]}
          >
            <Text style={tw`text-white font-bold tracking-widest text-lg`}>CALL 911</Text>
          </TouchableOpacity>

        </Animated.View>
      </ScrollView>
    </View>
  );
}
