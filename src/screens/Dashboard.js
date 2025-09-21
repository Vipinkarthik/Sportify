import React, { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, LayoutAnimation, Platform, UIManager, Image, FlatList, Dimensions } from 'react-native';
import Header from '../components/Header';
import { COLORS } from '../theme';
import { Ionicons, MaterialIcons, FontAwesome5 } from '@expo/vector-icons';
import AppButton from '../components/AppButton';
import * as Animatable from 'react-native-animatable';
import { useAuth } from '../contexts/AuthContext';

if (Platform.OS === 'android') {
  UIManager.setLayoutAnimationEnabledExperimental && UIManager.setLayoutAnimationEnabledExperimental(true);
}

const { width } = Dimensions.get('window');

export default function Dashboard({ navigation }) {
  const { user, signOut } = useAuth();

  const [expanded, setExpanded] = useState({
    motivation: true,
    evaluations: false,
    achievements: false,
    quickActions: true,
  });

  const toggleSection = (section) => {
    LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
    setExpanded({ ...expanded, [section]: !expanded[section] });
  };

  const dailyQuotes = [
    { text: "Success is the sum of small efforts, repeated day in and day out.", image: require('../../assets/images/moti.webp') },
    { text: "Push yourself because no one else is going to do it for you.", image: require('../../assets/images/moti2.webp') },
    { text: "Discipline is the bridge between goals and accomplishment.", image: require('../../assets/images/athlete3.jpg') },
    { text: "Don't limit your challenges, challenge your limits.", image: require('../../assets/images/athlete1.jpg') },
  ];

  const recentEvaluations = [
    { title: "Situps Evaluation", image: require('../../assets/images/jump.jpg') },
    { title: "Sprint Evaluation", image: require('../../assets/images/jump2.jpg') },
    { title: "Jump Evaluation", image: require('../../assets/images/athlete2.jpg') },
  ];

  return (
    <View style={{ flex: 1, backgroundColor: COLORS.bg }}>
      <Header 
        title={`Welcome, ${user?.name || 'Athlete'}`} 
        right={
          <TouchableOpacity onPress={signOut}>
            <Ionicons name="log-out-outline" size={24} color={COLORS.textLight} />
          </TouchableOpacity>
        } 
      />

      <ScrollView contentContainerStyle={{ padding: 20 }}>

        <Animatable.View animation="fadeInUp" style={{ backgroundColor: '#061426', borderRadius: 20, padding: 20, marginBottom: 20 }}>

          {/* Daily Motivation Carousel */}
          <TouchableOpacity onPress={() => toggleSection('motivation')} style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: expanded.motivation ? 12 : 0 }}>
            <View style={{ flexDirection: 'row', alignItems: 'center' }}>
              <MaterialIcons name="emoji-objects" size={28} color="#fbbf24" style={{ marginRight: 10 }} />
              <Text style={{ color: COLORS.textLight, fontSize: 18, fontWeight: '700' }}>Daily Motivation</Text>
            </View>
            <Ionicons name={expanded.motivation ? 'chevron-up' : 'chevron-down'} size={24} color={COLORS.textLight} />
          </TouchableOpacity>
          {expanded.motivation && (
            <FlatList
              horizontal
              data={dailyQuotes}
              keyExtractor={(item, index) => index.toString()}
              showsHorizontalScrollIndicator={false}
              style={{ marginBottom: 12 }}
              renderItem={({ item }) => (
                <Animatable.View animation="fadeInUp" style={{ width: width * 0.7, marginRight: 15, borderRadius: 16, overflow: 'hidden', backgroundColor: '#071029' }}>
                  <Image source={item.image} style={{ width: '100%', height: 150 }} resizeMode="cover" />
                  <Text style={{ color: COLORS.textMuted, fontSize: 14, padding: 10 }}>{item.text}</Text>
                </Animatable.View>
              )}
            />
          )}

          {/* Recent Evaluations */}
          <TouchableOpacity onPress={() => toggleSection('evaluations')} style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 18 }}>
            <View style={{ flexDirection: 'row', alignItems: 'center' }}>
              <Ionicons name="clipboard" size={28} color="#3b82f6" style={{ marginRight: 10 }} />
              <Text style={{ color: COLORS.textLight, fontSize: 18, fontWeight: '700' }}>Recent Evaluations</Text>
            </View>
            <Ionicons name={expanded.evaluations ? 'chevron-up' : 'chevron-down'} size={24} color={COLORS.textLight} />
          </TouchableOpacity>
          {expanded.evaluations && (
            <Animatable.View animation="fadeInUp" style={{ marginTop: 10 }}>
              {recentEvaluations.map((evalItem, i) => (
                <TouchableOpacity key={i} onPress={() => navigation.navigate('History')} style={{ flexDirection: 'row', backgroundColor: '#071029', padding: 12, borderRadius: 12, marginBottom: 8 }}>
                  <Image source={evalItem.image} style={{ width: 60, height: 60, borderRadius: 12, marginRight: 12 }} />
                  <View style={{ justifyContent: 'center' }}>
                    <Text style={{ color: COLORS.textLight, fontSize: 16 }}>{evalItem.title}</Text>
                    <Text style={{ color: COLORS.textMuted, fontSize: 12 }}>Tap to view details</Text>
                  </View>
                </TouchableOpacity>
              ))}
            </Animatable.View>
          )}

          {/* Achievements */}
          <TouchableOpacity onPress={() => toggleSection('achievements')} style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 18 }}>
            <View style={{ flexDirection: 'row', alignItems: 'center' }}>
              <FontAwesome5 name="award" size={28} color="#22c55e" style={{ marginRight: 10 }} />
              <Text style={{ color: COLORS.textLight, fontSize: 18, fontWeight: '700' }}>Achievements</Text>
            </View>
            <Ionicons name={expanded.achievements ? 'chevron-up' : 'chevron-down'} size={24} color={COLORS.textLight} />
          </TouchableOpacity>
          {expanded.achievements && (
            <Animatable.View animation="fadeInUp" style={{ flexDirection: 'row', justifyContent: 'space-between', marginTop: 10 }}>
              <View style={{ alignItems: 'center' }}>
                <Ionicons name="star" size={28} color="#facc15" />
                <Text style={{ color: COLORS.textMuted, marginTop: 4, fontSize: 12 }}>Starter</Text>
              </View>
              <View style={{ alignItems: 'center' }}>
                <Ionicons name="flame" size={28} color="#ef4444" />
                <Text style={{ color: COLORS.textMuted, marginTop: 4, fontSize: 12 }}>Consistency</Text>
              </View>
              <View style={{ alignItems: 'center' }}>
                <Ionicons name="trophy" size={28} color="#22c55e" />
                <Text style={{ color: COLORS.textMuted, marginTop: 4, fontSize: 12 }}>Top Score</Text>
              </View>
            </Animatable.View>
          )}

        </Animatable.View>

        {/* Leaderboard */}
        <Animatable.View animation="fadeInUp" delay={250} style={{ marginBottom: 20 }}>
          <AppButton title="Leaderboard" onPress={() => navigation.navigate('Leaderboard')} />
        </Animatable.View>

        {/* Quick Actions */}
        <Animatable.View animation="fadeInUp" delay={300} style={{ backgroundColor: '#061426', borderRadius: 20, padding: 20, marginBottom: 20 }}>
          <Text style={{ color: COLORS.textLight, fontSize: 18, fontWeight: '700', marginBottom: 12 }}>Quick Actions</Text>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: 12 }}>
            <AppButton title="Upload Video" onPress={() => navigation.navigate('Upload')} style={{ flex: 1, marginRight: 8 }} />
            <AppButton title="History" onPress={() => navigation.navigate('History')} style={{ flex: 1, marginLeft: 8 }} />
          </View>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
            <AppButton title="AI Suggestions" onPress={() => navigation.navigate('AI')} style={{ flex: 1, marginRight: 8, backgroundColor: COLORS.accent }} />
            <AppButton title="Profile" onPress={() => alert('Profile stub')} style={{ flex: 1, marginLeft: 8, backgroundColor: '#ef4444' }} />
          </View>
        </Animatable.View>

      </ScrollView>
    </View>
  );
}
