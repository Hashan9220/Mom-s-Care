import React from 'react';
import { View, Text, ScrollView, TouchableOpacity } from 'react-native';
import Animated, { FadeInUp } from 'react-native-reanimated';
import { Settings, Bell, Shield, Users, Moon, LogOut, ChevronRight } from 'lucide-react-native';
import { Card } from '../components/Card';
import { tw } from '../lib/tailwind';

export function Profile() {
  return (
    <ScrollView contentContainerStyle={tw`p-6 pb-28`} showsVerticalScrollIndicator={false}>
      <Animated.View entering={FadeInUp.delay(100).springify()}>
        
        {/* Header */}
        <View style={tw`flex-col items-center pt-4 pb-2 mb-6`}>
          <View style={tw`w-24 h-24 rounded-full bg-primary/30 items-center justify-center mb-4 border-4 border-white shadow-sm`}>
            <Text style={tw`text-3xl font-bold text-primary-dark`}>S</Text>
          </View>
          <Text style={tw`text-2xl font-bold text-text-primary`}>Sarah Jenkins</Text>
          <Text style={tw`text-text-secondary mt-1 tracking-wide`}>Due: Feb 14, 2024 • Week 24</Text>
        </View>

        {/* Medical Info */}
        <Card className="mb-6">
          <Text style={tw`font-semibold text-text-primary mb-4`}>Medical Profile</Text>
          <View style={tw`flex-row flex-wrap`}>
            <View style={tw`w-1/2 mb-4 pr-2`}>
              <Text style={tw`text-xs text-text-muted mb-1`}>Blood Type</Text>
              <Text style={tw`font-medium text-text-primary`}>O Positive</Text>
            </View>
            <View style={tw`w-1/2 mb-4 pl-2`}>
              <Text style={tw`text-xs text-text-muted mb-1`}>Pre-pregnancy BMI</Text>
              <Text style={tw`font-medium text-text-primary`}>22.4 (Normal)</Text>
            </View>
            <View style={tw`w-full`}>
              <Text style={tw`text-xs text-text-muted mb-1`}>Allergies</Text>
              <Text style={tw`font-medium text-text-primary`}>Penicillin</Text>
            </View>
          </View>
        </Card>

        {/* Settings List */}
        <View style={tw`space-y-3 mb-6`}>
          <Text style={tw`font-semibold text-text-primary px-1 mt-2 mb-2`}>Settings</Text>

          <Card className="p-0 overflow-hidden mb-4">
            <View style={tw`bg-white`}>
              <TouchableOpacity activeOpacity={0.7} style={tw`flex-row items-center justify-between p-4 border-b border-gray-100`}>
                <View style={tw`flex-row items-center`}>
                  <View style={tw`w-8 h-8 rounded-full bg-blue-50 items-center justify-center mr-3`}>
                    <Bell size={16} color="#3b82f6" />
                  </View>
                  <Text style={tw`font-medium text-text-primary`}>Notifications</Text>
                </View>
                <ChevronRight size={20} color={tw.color('text-muted')} />
              </TouchableOpacity>

              <TouchableOpacity activeOpacity={0.7} style={tw`flex-row items-center justify-between p-4 border-b border-gray-100`}>
                <View style={tw`flex-row items-center`}>
                  <View style={tw`w-8 h-8 rounded-full bg-purple-50 items-center justify-center mr-3`}>
                    <Users size={16} color="#a855f7" />
                  </View>
                  <Text style={tw`font-medium text-text-primary`}>Partner Sharing</Text>
                </View>
                <ChevronRight size={20} color={tw.color('text-muted')} />
              </TouchableOpacity>

              <TouchableOpacity activeOpacity={0.7} style={tw`flex-row items-center justify-between p-4`}>
                <View style={tw`flex-row items-center`}>
                  <View style={tw`w-8 h-8 rounded-full bg-gray-100 items-center justify-center mr-3`}>
                    <Moon size={16} color="#4b5563" />
                  </View>
                  <Text style={tw`font-medium text-text-primary`}>Dark Mode</Text>
                </View>
                <View style={tw`w-11 h-6 bg-gray-200 rounded-full justify-center pl-0.5`}>
                  <View style={tw`w-5 h-5 bg-white rounded-full shadow-sm`} />
                </View>
              </TouchableOpacity>
            </View>
          </Card>

          <Card className="p-0 overflow-hidden mb-6">
            <TouchableOpacity activeOpacity={0.7} style={tw`flex-row items-center justify-between p-4 bg-white`}>
              <View style={tw`flex-row items-center`}>
                <View style={tw`w-8 h-8 rounded-full bg-green-50 items-center justify-center mr-3`}>
                  <Shield size={16} color="#16a34a" />
                </View>
                <View>
                  <Text style={tw`font-medium text-text-primary`}>Privacy & Data</Text>
                  <Text style={tw`text-xs text-text-muted mt-0.5`}>HIPAA Compliant</Text>
                </View>
              </View>
              <ChevronRight size={20} color={tw.color('text-muted')} />
            </TouchableOpacity>
          </Card>
        </View>

        <TouchableOpacity activeOpacity={0.7} style={tw`flex-row justify-center items-center w-full py-4`}>
          <LogOut size={20} color={tw.color('accent-coral')} style={tw`mr-2`} />
          <Text style={tw`text-lg font-medium text-accent-coral`}>Sign Out</Text>
        </TouchableOpacity>

      </Animated.View>
    </ScrollView>
  );
}
