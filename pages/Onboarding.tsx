import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity } from 'react-native';
import Animated, { FadeInRight, FadeOutLeft } from 'react-native-reanimated';
import { ChevronRight, Heart, Calendar as CalendarIcon } from 'lucide-react-native';
import { tw } from '../lib/tailwind';

interface OnboardingProps {
  onComplete: () => void;
}

export function Onboarding({ onComplete }: OnboardingProps) {
  const [step, setStep] = useState(1);
  const nextStep = () => { if (step < 3) setStep(step + 1); else onComplete(); };
  const skip = () => onComplete();

  return (
    <View style={tw`flex-1 bg-app-bg p-6`}>
      {/* Progress Dots */}
      <View style={tw`flex-row justify-center mt-8 mb-12`}>
        {[1, 2, 3].map((i) => (
          <View key={i} style={[tw`h-2 rounded-full mx-1`, step === i ? tw`w-8 bg-primary-dark` : tw`w-2 bg-primary/30`]} />
        ))}
      </View>

      <View style={tw`flex-1 relative`}>
        {step === 1 && (
          <Animated.View entering={FadeInRight} exiting={FadeOutLeft} style={tw`flex-1 items-center justify-center -mt-20`}>
             <View style={tw`w-48 h-48 bg-primary/20 rounded-full items-center justify-center mb-8 relative`}>
                <Heart size={80} color={tw.color('primary-dark') || '#F48FB1'} />
             </View>
             <Text style={tw`text-2xl font-bold text-text-primary mb-4 text-center`}>Welcome to your journey</Text>
             <Text style={tw`text-text-secondary text-lg px-4 text-center leading-7`}>We're here to support you and your baby every step of the way with a calm, safe space.</Text>
          </Animated.View>
        )}
        
        {step === 2 && (
          <Animated.View entering={FadeInRight} exiting={FadeOutLeft} style={tw`flex-1 mt-4`}>
             <Text style={tw`text-2xl font-bold text-text-primary mb-2`}>Let's get to know you</Text>
             <Text style={tw`text-text-secondary mb-8`}>This helps us personalize your experience.</Text>
             
             <View style={tw`space-y-6`}>
               <View style={tw`mb-4`}>
                 <Text style={tw`text-sm font-medium text-text-secondary mb-2`}>What should we call you?</Text>
                 <TextInput style={tw`w-full bg-white border border-primary/30 rounded-xl px-4 py-3 text-text-primary`} placeholder="e.g. Sarah" />
               </View>
               <View>
                 <Text style={tw`text-sm font-medium text-text-secondary mb-2`}>Expected Due Date</Text>
                 <View style={tw`relative flex-row items-center`}>
                    <CalendarIcon size={20} color={tw.color('text-muted') || '#A1887F'} style={tw`absolute left-4 z-10`} />
                    <TextInput style={tw`w-full bg-white border border-primary/30 rounded-xl pl-12 pr-4 py-3 text-text-primary`} placeholder="YYYY-MM-DD" />
                 </View>
               </View>
             </View>
          </Animated.View>
        )}

        {step === 3 && (
          <Animated.View entering={FadeInRight} exiting={FadeOutLeft} style={tw`flex-1 mt-4`}>
             <Text style={tw`text-2xl font-bold text-text-primary mb-2`}>Health Profile</Text>
             <Text style={tw`text-text-secondary mb-6`}>Select any conditions you're monitoring.</Text>
             
             <View style={tw`space-y-3`}>
               {['Gestational Diabetes', 'Hypertension', 'Anemia', 'Thyroid Condition'].map((condition, idx) => (
                 <TouchableOpacity key={idx} activeOpacity={0.7} style={tw`flex-row items-center p-4 bg-white rounded-xl border border-primary/20 mb-3`}>
                   <View style={tw`w-5 h-5 rounded border border-primary items-center justify-center mr-3`} />
                   <Text style={tw`text-text-primary font-medium`}>{condition}</Text>
                 </TouchableOpacity>
               ))}
             </View>
          </Animated.View>
        )}
      </View>

      <View style={tw`mt-auto pt-6 pb-8`}>
        <TouchableOpacity
          onPress={nextStep}
          activeOpacity={0.8}
          style={[tw`w-full bg-primary-dark rounded-full py-4 flex-row items-center justify-center mb-4`, { shadowColor: '#F8BBD0', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.3, shadowRadius: 10, elevation: 5 }]}
        >
          <Text style={tw`text-white font-semibold text-lg`}>{step === 3 ? 'Start My Journey' : 'Continue'}</Text>
          {step < 3 && <ChevronRight size={20} color="white" style={tw`ml-2`} />}
        </TouchableOpacity>
        {step < 3 && (
          <TouchableOpacity onPress={skip} style={tw`py-2 items-center`}>
            <Text style={tw`text-text-muted font-medium`}>Skip for now</Text>
          </TouchableOpacity>
        )}
      </View>
    </View>
  );
}
