import { useCallback, useEffect, useState } from 'react';
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  ActivityIndicator,
} from 'react-native';
import { HistoryScreenProps } from '../../navigation/types';
import { paymentService } from '../../services/paymentService';
import { Payment } from '../../types';
import { Colors, urgencyColor } from '../../constants/colors';

function statusColor(status: Payment['status']): string {
  if (status === 'paid') return Colors.success;
  if (status === 'overdue') return Colors.danger;
  if (status === 'partial') return Colors.warning;
  return Colors.textTertiary;
}

export default function HistoryScreen(_props: HistoryScreenProps) {
  const [payments, setPayments] = useState<Payment[]>([]);
  const [loading, setLoading] = useState(false);

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const { payments: data } = await paymentService.getHistory();
      setPayments(data);
    } catch {
      // error state could be added here
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color={Colors.primary} />
      </View>
    );
  }

  if (!loading && payments.length === 0) {
    return (
      <View style={styles.center}>
        <Text style={styles.emptyTitle}>No payment history</Text>
        <Text style={styles.emptyBody}>Payments from the last 6 months will appear here.</Text>
      </View>
    );
  }

  return (
    <FlatList
      data={payments}
      keyExtractor={(p) => p.id}
      contentContainerStyle={styles.list}
      renderItem={({ item: p }) => (
        <View style={styles.row}>
          <View style={[styles.statusDot, { backgroundColor: urgencyColor(p.urgency) }]} />
          <View style={{ flex: 1 }}>
            <Text style={styles.cardName}>{p.cardName ?? p.issuer}</Text>
            <Text style={styles.dueDate}>{p.dueDate}</Text>
          </View>
          <View style={{ alignItems: 'flex-end' }}>
            <Text style={styles.amount}>${p.amountDue.toFixed(2)}</Text>
            <Text style={[styles.status, { color: statusColor(p.status) }]}>
              {p.status.charAt(0).toUpperCase() + p.status.slice(1)}
            </Text>
          </View>
        </View>
      )}
      showsVerticalScrollIndicator={false}
    />
  );
}

const styles = StyleSheet.create({
  center: { flex: 1, justifyContent: 'center', alignItems: 'center', paddingHorizontal: 32 },
  emptyTitle: { fontSize: 17, fontWeight: '600', color: Colors.textPrimary, marginBottom: 8 },
  emptyBody: { fontSize: 14, color: Colors.textSecondary, textAlign: 'center' },
  list: { paddingHorizontal: 16, paddingVertical: 8 },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: Colors.borderLight,
    gap: 12,
  },
  statusDot: { width: 10, height: 10, borderRadius: 5 },
  cardName: { fontSize: 14, fontWeight: '600', color: Colors.textPrimary },
  dueDate: { fontSize: 12, color: Colors.textTertiary, marginTop: 2 },
  amount: { fontSize: 15, fontWeight: '600', color: Colors.textPrimary },
  status: { fontSize: 12, marginTop: 2 },
});
