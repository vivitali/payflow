import { View, Text, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { SettingsScreenProps } from '../../navigation/types';
import { useAuthStore } from '../../store/authStore';
import { useCardsStore } from '../../store/cardsStore';
import { authService } from '../../services/authService';
import { Colors } from '../../constants/colors';

export default function SettingsScreen(_props: SettingsScreenProps) {
  const { refreshToken, logout } = useAuthStore();
  const clearCards = useCardsStore((s) => s.clear);

  const handleLogout = () => {
    Alert.alert('Sign out', 'Are you sure you want to sign out?', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Sign Out',
        style: 'destructive',
        onPress: async () => {
          try {
            if (refreshToken) await authService.logout(refreshToken);
          } catch {
            // ignore — still log out locally
          }
          clearCards();
          logout();
        },
      },
    ]);
  };

  return (
    <View style={styles.container}>
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Account</Text>

        <TouchableOpacity style={styles.row} onPress={handleLogout}>
          <Ionicons name="log-out-outline" size={20} color={Colors.danger} style={styles.rowIcon} />
          <Text style={[styles.rowText, { color: Colors.danger }]}>Sign Out</Text>
          <Ionicons name="chevron-forward" size={16} color={Colors.textDisabled} />
        </TouchableOpacity>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>App</Text>
        <View style={styles.row}>
          <Ionicons name="information-circle-outline" size={20} color={Colors.textSecondary} style={styles.rowIcon} />
          <Text style={styles.rowText}>Version</Text>
          <Text style={styles.rowValue}>1.0.0</Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.surfaceOverlay },
  section: { marginTop: 28, backgroundColor: Colors.background },
  sectionTitle: {
    fontSize: 12,
    fontWeight: '700',
    color: Colors.textTertiary,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
    paddingHorizontal: 16,
    paddingBottom: 8,
    paddingTop: 4,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: Colors.borderLight,
  },
  rowIcon: { marginRight: 12 },
  rowText: { flex: 1, fontSize: 15, color: Colors.textPrimary },
  rowValue: { fontSize: 15, color: Colors.textTertiary },
});
