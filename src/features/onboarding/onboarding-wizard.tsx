import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ActivityIndicator,
  ScrollView,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useAuthStore } from '@/stores/auth-store';
import { MascotOwl } from '@/components/mascot-owl';
import { AcademicYear, DailyGoalMinutes } from '@/types/auth';
import { Spacing } from '@/constants/theme';

const ACADEMIC_YEARS: { label: string; value: AcademicYear; desc: string }[] = [
  { label: '1st Year (Freshman)', value: '1st', desc: 'Engineering Physics, Chemistry & Mechanics Fundamentals' },
  { label: '2nd Year (Sophomore)', value: '2nd', desc: 'Thermodynamics, Strength of Materials & Kinematics' },
  { label: '3rd Year (Junior)', value: '3rd', desc: 'Fluid Machinery, Machine Design & Heat Transfer' },
  { label: '4th Year (Senior)', value: '4th', desc: 'CAD/CAM, Mechatronics & Power Plant Engineering' },
];

const DAILY_GOALS: { label: string; value: DailyGoalMinutes; tag: string }[] = [
  { label: '5 Mins / Day', value: 5, tag: 'Casual Maintenance' },
  { label: '10 Mins / Day', value: 10, tag: 'Standard Cadet Pace' },
  { label: '15 Mins / Day', value: 15, tag: 'Intense Engineering Rigor' },
  { label: '20 Mins / Day', value: 20, tag: 'Mastery & Exam Preparation' },
];

export const OnboardingWizard: React.FC = () => {
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [selectedYear, setSelectedYear] = useState<AcademicYear>('2nd');
  const [selectedGoal, setSelectedGoal] = useState<DailyGoalMinutes>(10);

  const { completeOnboarding, isLoading, error } = useAuthStore();

  const handleFinish = async () => {
    await completeOnboarding(selectedYear, selectedGoal);
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        {/* Progress Indicator */}
        <View style={styles.progressContainer}>
          <View style={[styles.progressBar, { width: `${(step / 3) * 100}%` }]} />
        </View>

        {step === 1 && (
          <View style={styles.stepContainer}>
            <Text style={styles.stepTag}>STEP 1 OF 3</Text>
            <Text style={styles.stepTitle}>Select Your Academic Standing</Text>
            <Text style={styles.stepSubtitle}>
              Calibrates your Mechanical Engineering syllabus and exercise difficulty.
            </Text>

            <View style={styles.optionsList}>
              {ACADEMIC_YEARS.map((item) => {
                const isSelected = selectedYear === item.value;
                return (
                  <TouchableOpacity
                    key={item.value}
                    style={[styles.cardOption, isSelected && styles.cardOptionSelected]}
                    onPress={() => setSelectedYear(item.value)}
                  >
                    <Text style={[styles.optionTitle, isSelected && styles.optionTitleSelected]}>
                      {item.label}
                    </Text>
                    <Text style={styles.optionDesc}>{item.desc}</Text>
                  </TouchableOpacity>
                );
              })}
            </View>

            <TouchableOpacity style={styles.nextButton} onPress={() => setStep(2)}>
              <Text style={styles.nextButtonText}>CONTINUE TO DAILY GOAL →</Text>
            </TouchableOpacity>
          </View>
        )}

        {step === 2 && (
          <View style={styles.stepContainer}>
            <Text style={styles.stepTag}>STEP 2 OF 3</Text>
            <Text style={styles.stepTitle}>Commit to a Daily Practice Goal</Text>
            <Text style={styles.stepSubtitle}>
              Small, repeatable daily sessions build lasting mechanical intuition.
            </Text>

            <View style={styles.optionsList}>
              {DAILY_GOALS.map((item) => {
                const isSelected = selectedGoal === item.value;
                return (
                  <TouchableOpacity
                    key={item.value}
                    style={[styles.cardOption, isSelected && styles.cardOptionSelected]}
                    onPress={() => setSelectedGoal(item.value)}
                  >
                    <View style={styles.optionRow}>
                      <Text style={[styles.optionTitle, isSelected && styles.optionTitleSelected]}>
                        {item.label}
                      </Text>
                      <Text style={styles.badgeTag}>{item.tag}</Text>
                    </View>
                  </TouchableOpacity>
                );
              })}
            </View>

            <View style={styles.buttonRow}>
              <TouchableOpacity style={styles.backButton} onPress={() => setStep(1)}>
                <Text style={styles.backButtonText}>← BACK</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.nextButtonFlex} onPress={() => setStep(3)}>
                <Text style={styles.nextButtonText}>REVIEW PROFILE →</Text>
              </TouchableOpacity>
            </View>
          </View>
        )}

        {step === 3 && (
          <View style={styles.stepContainerCenter}>
            <MascotOwl
              size={130}
              message="Cadet parameters calibrated! Welcome to the MechLingo Engineering Workbench."
            />

            <Text style={styles.summaryTitle}>Mechanical Cadet Profile Ready</Text>

            <View style={styles.summaryBox}>
              <View style={styles.summaryRow}>
                <Text style={styles.summaryLabel}>Academic Year:</Text>
                <Text style={styles.summaryValue}>{selectedYear} Year Mechanical</Text>
              </View>
              <View style={styles.summaryRow}>
                <Text style={styles.summaryLabel}>Daily Commitment:</Text>
                <Text style={styles.summaryValue}>{selectedGoal} Minutes / Day</Text>
              </View>
              <View style={styles.summaryRow}>
                <Text style={styles.summaryLabel}>Curriculum Path:</Text>
                <Text style={styles.summaryValue}>Core Mechanical Engineering</Text>
              </View>
            </View>

            {error ? (
              <Text style={styles.errorText}>{error}</Text>
            ) : null}

            <TouchableOpacity
              style={[styles.finishButton, isLoading && styles.disabledButton]}
              onPress={handleFinish}
              disabled={isLoading}
            >
              {isLoading ? (
                <ActivityIndicator color="#FFFFFF" />
              ) : (
                <Text style={styles.finishButtonText}>LAUNCH WORKBENCH & START LEARNING 🚀</Text>
              )}
            </TouchableOpacity>
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
};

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
  progressContainer: {
    height: 4,
    backgroundColor: '#1F2228',
    borderRadius: 2,
    overflow: 'hidden',
    marginBottom: Spacing.two,
  },
  progressBar: {
    height: '100%',
    backgroundColor: '#E63946',
  },
  stepContainer: {
    gap: Spacing.three,
  },
  stepContainerCenter: {
    alignItems: 'center',
    gap: Spacing.four,
    paddingTop: Spacing.three,
  },
  stepTag: {
    color: '#FFB703',
    fontWeight: '800',
    fontSize: 11,
    letterSpacing: 1.5,
  },
  stepTitle: {
    color: '#FFFFFF',
    fontSize: 24,
    fontWeight: '800',
  },
  stepSubtitle: {
    color: '#90949C',
    fontSize: 14,
    lineHeight: 20,
  },
  optionsList: {
    gap: Spacing.three,
    marginTop: Spacing.two,
  },
  cardOption: {
    backgroundColor: '#1B1C20',
    padding: Spacing.four,
    borderRadius: 14,
    borderWidth: 1.5,
    borderColor: '#2A2D34',
    gap: Spacing.one,
  },
  cardOptionSelected: {
    borderColor: '#E63946',
    backgroundColor: '#261719',
  },
  optionTitle: {
    color: '#E0E1E6',
    fontSize: 16,
    fontWeight: '700',
  },
  optionTitleSelected: {
    color: '#FFFFFF',
  },
  optionDesc: {
    color: '#8A8E96',
    fontSize: 13,
  },
  optionRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  badgeTag: {
    color: '#FFB703',
    fontSize: 12,
    fontWeight: '600',
    backgroundColor: '#30240E',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
  },
  nextButton: {
    backgroundColor: '#E63946',
    paddingVertical: Spacing.three,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: Spacing.four,
  },
  nextButtonText: {
    color: '#FFFFFF',
    fontWeight: '800',
    fontSize: 14,
    letterSpacing: 1,
  },
  buttonRow: {
    flexDirection: 'row',
    gap: Spacing.three,
    marginTop: Spacing.four,
  },
  backButton: {
    backgroundColor: '#1B1C20',
    paddingVertical: Spacing.three,
    paddingHorizontal: Spacing.four,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#2A2D34',
    alignItems: 'center',
  },
  backButtonText: {
    color: '#90949C',
    fontWeight: '700',
    fontSize: 13,
  },
  nextButtonFlex: {
    flex: 1,
    backgroundColor: '#E63946',
    paddingVertical: Spacing.three,
    borderRadius: 12,
    alignItems: 'center',
  },
  summaryTitle: {
    color: '#FFFFFF',
    fontSize: 22,
    fontWeight: '800',
    textAlign: 'center',
  },
  summaryBox: {
    backgroundColor: '#1B1C20',
    borderRadius: 14,
    padding: Spacing.four,
    width: '100%',
    borderWidth: 1,
    borderColor: '#2A2D34',
    gap: Spacing.three,
  },
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  summaryLabel: {
    color: '#8A8E96',
    fontSize: 14,
  },
  summaryValue: {
    color: '#FFFFFF',
    fontWeight: '700',
    fontSize: 14,
  },
  errorText: {
    color: '#FF8A8A',
    fontSize: 13,
  },
  finishButton: {
    backgroundColor: '#E63946',
    paddingVertical: Spacing.four,
    paddingHorizontal: Spacing.five,
    borderRadius: 14,
    alignItems: 'center',
    width: '100%',
    elevation: 4,
  },
  finishButtonText: {
    color: '#FFFFFF',
    fontWeight: '900',
    fontSize: 14,
    letterSpacing: 1,
  },
  disabledButton: {
    opacity: 0.6,
  },
});
