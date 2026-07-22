import React from 'react';
import { StyleSheet, Text, View, TouchableOpacity, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useAuthStore } from '@/stores/auth-store';
import { MascotOwl } from '@/components/mascot-owl';
import { Spacing } from '@/constants/theme';

export default function HomeScreen() {
  const { user, signOut } = useAuthStore();

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        {/* Top User Bar */}
        <View style={styles.topBar}>
          <View>
            <Text style={styles.userEmail}>{user?.email}</Text>
            <Text style={styles.userBadge}>
              {user?.academicYear ? `${user.academicYear} Year Mechanical` : 'Cadet'}
            </Text>
          </View>
          <TouchableOpacity style={styles.signOutButton} onPress={signOut}>
            <Text style={styles.signOutText}>SIGN OUT</Text>
          </TouchableOpacity>
        </View>

        {/* Hero Section */}
        <View style={styles.heroCard}>
          <MascotOwl size={100} message="Ready for today's Mechanical Engineering practice?" />
          <Text style={styles.heroTitle}>Mechanical Workbench</Text>
          <Text style={styles.heroSubtitle}>
            Target: {user?.dailyGoalMinutes || 10} Mins / Day
          </Text>
        </View>

        {/* Milestone 2 Teaser Card */}
        <View style={styles.curriculumCard}>
          <Text style={styles.cardHeaderTag}>MILESTONE 2 — PREVIEW</Text>
          <Text style={styles.curriculumTitle}>Core Mechanical Engineering Pathway</Text>
          <Text style={styles.curriculumDesc}>
            Seeded learning units including Fluid Mechanics, Thermodynamics, Kinematics of Machinery, and Material Science will unlock in Milestone 2.
          </Text>

          <View style={styles.unitPill}>
            <Text style={styles.unitPillText}>⚙️ Unit 1: Statics & Vector Equilibrium</Text>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0F1012',
  },
  scrollContent: {
    paddingHorizontal: Spacing.four,
    paddingVertical: Spacing.four,
    gap: Spacing.four,
  },
  topBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingBottom: Spacing.two,
    borderBottomWidth: 1,
    borderBottomColor: '#1F2228',
  },
  userEmail: {
    color: '#FFFFFF',
    fontWeight: '700',
    fontSize: 15,
  },
  userBadge: {
    color: '#FFB703',
    fontSize: 12,
    fontWeight: '600',
    marginTop: 2,
  },
  signOutButton: {
    backgroundColor: '#1C1D21',
    paddingHorizontal: Spacing.three,
    paddingVertical: Spacing.two,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#2A2D34',
  },
  signOutText: {
    color: '#E63946',
    fontWeight: '800',
    fontSize: 11,
  },
  heroCard: {
    backgroundColor: '#17181C',
    borderRadius: 20,
    padding: Spacing.five,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#2D3037',
    gap: Spacing.three,
  },
  heroTitle: {
    color: '#FFFFFF',
    fontSize: 24,
    fontWeight: '900',
  },
  heroSubtitle: {
    color: '#90949C',
    fontSize: 13,
    fontWeight: '600',
  },
  curriculumCard: {
    backgroundColor: '#1C1E24',
    borderRadius: 16,
    padding: Spacing.four,
    borderWidth: 1,
    borderColor: '#2E323C',
    gap: Spacing.two,
  },
  cardHeaderTag: {
    color: '#E63946',
    fontSize: 10,
    fontWeight: '900',
    letterSpacing: 1.5,
  },
  curriculumTitle: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '700',
  },
  curriculumDesc: {
    color: '#90949C',
    fontSize: 13,
    lineHeight: 18,
  },
  unitPill: {
    backgroundColor: '#261719',
    padding: Spacing.three,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#E63946',
    marginTop: Spacing.one,
  },
  unitPillText: {
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: '700',
  },
});
