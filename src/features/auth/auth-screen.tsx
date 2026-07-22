import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useAuthStore } from '@/stores/auth-store';
import { Spacing } from '@/constants/theme';

export const AuthScreen: React.FC = () => {
  const [isSignUp, setIsSignUp] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const { signIn, signUp, isLoading, error, clearError } = useAuthStore();

  const handleSubmit = async () => {
    if (!email.trim() || !password.trim()) return;
    clearError();
    if (isSignUp) {
      await signUp(email.trim(), password);
    } else {
      await signIn(email.trim(), password);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.keyboardView}
      >
        <ScrollView contentContainerStyle={styles.scrollContent}>
          <View style={styles.headerSection}>
            <Text style={styles.brandTitle}>MECH<Text style={styles.brandHighlight}>LINGO</Text></Text>
            <Text style={styles.brandSubtitle}>Mechanical Engineering Practice</Text>
          </View>

          <View style={styles.card}>
            <Text style={styles.cardTitle}>
              {isSignUp ? 'Create Cadet Account' : 'Welcome Back, Engineer'}
            </Text>

            {error ? (
              <View style={styles.errorBanner}>
                <Text style={styles.errorText}>{error}</Text>
              </View>
            ) : null}

            <View style={styles.inputGroup}>
              <Text style={styles.inputLabel}>EMAIL ADDRESS</Text>
              <TextInput
                style={styles.input}
                placeholder="student@university.edu"
                placeholderTextColor="#60646C"
                value={email}
                onChangeText={setEmail}
                keyboardType="email-address"
                autoCapitalize="none"
              />
            </View>

            <View style={styles.inputGroup}>
              <Text style={styles.inputLabel}>PASSWORD</Text>
              <TextInput
                style={styles.input}
                placeholder="••••••••••••"
                placeholderTextColor="#60646C"
                value={password}
                onChangeText={setPassword}
                secureTextEntry
              />
            </View>

            <TouchableOpacity
              style={[styles.submitButton, isLoading && styles.disabledButton]}
              onPress={handleSubmit}
              disabled={isLoading}
            >
              {isLoading ? (
                <ActivityIndicator color="#FFFFFF" />
              ) : (
                <Text style={styles.submitButtonText}>
                  {isSignUp ? 'INITIALIZE CADET PROFILE' : 'ACCESS WORKBENCH'}
                </Text>
              )}
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.toggleButton}
              onPress={() => {
                clearError();
                setIsSignUp(!isSignUp);
              }}
            >
              <Text style={styles.toggleText}>
                {isSignUp
                  ? 'Already registered? Sign In'
                  : "Don't have an account? Create One"}
              </Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0F1012',
  },
  keyboardView: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
    justifyContent: 'center',
    paddingHorizontal: Spacing.four,
    paddingVertical: Spacing.six,
  },
  headerSection: {
    alignItems: 'center',
    marginBottom: Spacing.six,
  },
  brandTitle: {
    fontSize: 36,
    fontWeight: '900',
    color: '#F0F0F3',
    letterSpacing: 2,
  },
  brandHighlight: {
    color: '#E63946', // Metallic Red Accent
  },
  brandSubtitle: {
    fontSize: 14,
    color: '#90949C',
    letterSpacing: 1,
    marginTop: Spacing.one,
    textTransform: 'uppercase',
  },
  card: {
    backgroundColor: '#1B1C20',
    borderRadius: 20,
    padding: Spacing.five,
    borderWidth: 1,
    borderColor: '#2A2D34',
    gap: Spacing.four,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.4,
    shadowRadius: 15,
    elevation: 5,
  },
  cardTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#FFFFFF',
    textAlign: 'center',
  },
  errorBanner: {
    backgroundColor: '#3A1417',
    padding: Spacing.three,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#E63946',
  },
  errorText: {
    color: '#FF8A8A',
    fontSize: 13,
    textAlign: 'center',
  },
  inputGroup: {
    gap: Spacing.one,
  },
  inputLabel: {
    fontSize: 11,
    fontWeight: '700',
    color: '#8A8E96',
    letterSpacing: 1,
  },
  input: {
    backgroundColor: '#121316',
    borderWidth: 1,
    borderColor: '#2D3037',
    borderRadius: 10,
    paddingHorizontal: Spacing.three,
    paddingVertical: Spacing.three,
    color: '#FFFFFF',
    fontSize: 15,
  },
  submitButton: {
    backgroundColor: '#E63946',
    borderRadius: 12,
    paddingVertical: Spacing.three,
    alignItems: 'center',
    marginTop: Spacing.two,
    elevation: 3,
  },
  disabledButton: {
    opacity: 0.6,
  },
  submitButtonText: {
    color: '#FFFFFF',
    fontWeight: '800',
    fontSize: 14,
    letterSpacing: 1,
  },
  toggleButton: {
    alignItems: 'center',
    paddingVertical: Spacing.two,
  },
  toggleText: {
    color: '#FFB703', // Amber highlight
    fontSize: 13,
    fontWeight: '600',
  },
});
