import React from 'react';
import { View, StyleSheet, Text } from 'react-native';
import { Spacing } from '@/constants/theme';

interface MascotOwlProps {
  size?: number;
  message?: string;
}

export const MascotOwl: React.FC<MascotOwlProps> = ({ size = 120, message }) => {
  return (
    <View style={styles.container}>
      <View style={[styles.owlBody, { width: size, height: size }]}>
        {/* Head & Ear Tufts */}
        <View style={styles.earTuftsContainer}>
          <View style={styles.earTuftLeft} />
          <View style={styles.earTuftRight} />
        </View>

        {/* Metallic Face Plate */}
        <View style={styles.facePlate}>
          {/* Glowing Eyes */}
          <View style={styles.eyesRow}>
            <View style={styles.eyeOuter}>
              <View style={styles.eyeInner} />
            </View>
            <View style={styles.eyeOuter}>
              <View style={styles.eyeInner} />
            </View>
          </View>

          {/* Mechanical Beak */}
          <View style={styles.beak} />

          {/* Armor Chest Plate Details */}
          <View style={styles.chestPlate}>
            <View style={styles.gearCore} />
          </View>
        </View>
      </View>

      {message && (
        <View style={styles.speechBubble}>
          <Text style={styles.speechText}>{message}</Text>
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justify: 'center',
    gap: Spacing.three,
  },
  owlBody: {
    backgroundColor: '#8B0000', // Metallic Red Base
    borderRadius: 60,
    borderWidth: 3,
    borderColor: '#D4AF37', // Gold/Warm Amber border
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 8,
    shadowColor: '#E63946',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.5,
    shadowRadius: 10,
  },
  earTuftsContainer: {
    position: 'absolute',
    top: -12,
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '70%',
  },
  earTuftLeft: {
    width: 0,
    height: 0,
    borderLeftWidth: 10,
    borderRightWidth: 10,
    borderBottomWidth: 20,
    borderLeftColor: 'transparent',
    borderRightColor: 'transparent',
    borderBottomColor: '#A00000',
    transform: [{ rotate: '-20deg' }],
  },
  earTuftRight: {
    width: 0,
    height: 0,
    borderLeftWidth: 10,
    borderRightWidth: 10,
    borderBottomWidth: 20,
    borderLeftColor: 'transparent',
    borderRightColor: 'transparent',
    borderBottomColor: '#A00000',
    transform: [{ rotate: '20deg' }],
  },
  facePlate: {
    width: '80%',
    height: '80%',
    backgroundColor: '#1E1E24',
    borderRadius: 40,
    alignItems: 'center',
    justifyContent: 'center',
    padding: Spacing.one,
  },
  eyesRow: {
    flexDirection: 'row',
    gap: Spacing.two,
    marginTop: 4,
  },
  eyeOuter: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: '#FFD700', // Glowing Yellow
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: '#FF4500',
  },
  eyeInner: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: '#000000',
  },
  beak: {
    width: 0,
    height: 0,
    borderLeftWidth: 6,
    borderRightWidth: 6,
    borderTopWidth: 10,
    borderLeftColor: 'transparent',
    borderRightColor: 'transparent',
    borderTopColor: '#FFA500',
    marginVertical: 4,
  },
  chestPlate: {
    width: 36,
    height: 20,
    backgroundColor: '#2A2D34',
    borderRadius: 6,
    borderWidth: 1,
    borderColor: '#E63946',
    alignItems: 'center',
    justifyContent: 'center',
  },
  gearCore: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: '#FFD700',
  },
  speechBubble: {
    backgroundColor: '#1C1D21',
    paddingHorizontal: Spacing.four,
    paddingVertical: Spacing.two,
    borderRadius: 16,
    borderWidth: 1.5,
    borderColor: '#E63946',
    maxWidth: 300,
  },
  speechText: {
    color: '#F0F0F3',
    fontSize: 14,
    fontWeight: '600',
    textAlign: 'center',
  },
});
