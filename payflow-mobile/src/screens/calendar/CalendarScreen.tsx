import { useCallback, useEffect, useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  ActivityIndicator,
  TouchableOpacity,
} from 'react-native';
import { Calendar, DateData } from 'react-native-calendars';
import { CalendarScreenProps } from '../../navigation/types';
import { paymentService } from '../../services/paymentService';
import { CalendarResponse, Payment } from '../../types';
import { Colors, urgencyColor } from '../../constants/colors';

function currentMonth(): string {
  const now = new Date();
  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}`;
}

function buildMarkedDates(payments: Payment[]): Record<string, any> {
  const marks: Record<string, { dots: Array<{ key: string; color: string }> }> = {};
  for (const p of payments) {
    const color = urgencyColor(p.urgency);
    if (!marks[p.dueDate]) marks[p.dueDate] = { dots: [] };
    marks[p.dueDate].dots.push({ key: p.id, color });
  }
  return marks;
}

export default function CalendarScreen(_props: CalendarScreenProps) {
  const [month, setMonth] = useState(currentMonth());
  const [data, setData] = useState<CalendarResponse | null>(null);
  const [loading, setLoading] = useState(false);
  const [selectedDate, setSelectedDate] = useState<string | null>(null);

  const load = useCallback(async (m: string) => {
    setLoading(true);
    try {
      const result = await paymentService.getCalendar(m);
      setData(result);
    } catch {
      // silently ignore — could show error toast in production
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    load(month);
  }, [month, load]);

  const markedDates = data ? buildMarkedDates(data.payments) : {};

  const selectedPayments = selectedDate
    ? (data?.payments ?? []).filter((p) => p.dueDate === selectedDate)
    : [];

  return (
    <View style={styles.container}>
      <Calendar
        current={month + '-01'}
        onMonthChange={(date: DateData) => {
          setMonth(`${date.year}-${String(date.month).padStart(2, '0')}`);
          setSelectedDate(null);
        }}
        onDayPress={(day: DateData) => setSelectedDate(day.dateString)}
        markedDates={{
          ...markedDates,
          ...(selectedDate
            ? {
                [selectedDate]: {
                  ...(markedDates[selectedDate] ?? {}),
                  selected: true,
                  selectedColor: Colors.primaryLight,
                },
              }
            : {}),
        }}
        markingType="multi-dot"
        theme={{
          backgroundColor: Colors.background,
          calendarBackground: Colors.background,
          textSectionTitleColor: Colors.textTertiary,
          selectedDayBackgroundColor: Colors.primary,
          selectedDayTextColor: Colors.textInverse,
          todayTextColor: Colors.primary,
          dayTextColor: Colors.textPrimary,
          textDisabledColor: Colors.textDisabled,
          arrowColor: Colors.primary,
          monthTextColor: Colors.textPrimary,
          indicatorColor: Colors.primary,
        }}
      />

      {loading && (
        <View style={styles.loadingRow}>
          <ActivityIndicator size="small" color={Colors.primary} />
        </View>
      )}

      {data && (
        <View style={styles.summary}>
          <View style={styles.summaryItem}>
            <Text style={styles.summaryValue}>${data.summary.totalDue.toFixed(2)}</Text>
            <Text style={styles.summaryLabel}>Total Due</Text>
          </View>
          <View style={styles.summaryDivider} />
          <View style={styles.summaryItem}>
            <Text style={styles.summaryValue}>{data.summary.paidCount}/{data.summary.paymentCount}</Text>
            <Text style={styles.summaryLabel}>Paid</Text>
          </View>
          <View style={styles.summaryDivider} />
          <View style={styles.summaryItem}>
            <Text style={[styles.summaryValue, data.summary.overdueCount > 0 && { color: Colors.danger }]}>
              {data.summary.overdueCount}
            </Text>
            <Text style={styles.summaryLabel}>Overdue</Text>
          </View>
        </View>
      )}

      <ScrollView style={styles.list} contentContainerStyle={styles.listContent}>
        {selectedDate && selectedPayments.length === 0 && (
          <Text style={styles.noPayments}>No payments on this date</Text>
        )}
        {(selectedDate ? selectedPayments : data?.payments ?? []).map((p) => (
          <View key={p.id} style={styles.paymentRow}>
            <View style={[styles.dot, { backgroundColor: urgencyColor(p.urgency) }]} />
            <View style={{ flex: 1 }}>
              <Text style={styles.paymentCard}>{p.cardName ?? p.issuer}</Text>
              <Text style={styles.paymentDate}>{p.dueDate}</Text>
            </View>
            <View style={{ alignItems: 'flex-end' }}>
              <Text style={styles.paymentAmount}>${p.amountDue.toFixed(2)}</Text>
              <Text style={[styles.paymentStatus, p.status === 'paid' && { color: Colors.success }]}>
                {p.status}
              </Text>
            </View>
          </View>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background },
  loadingRow: { paddingVertical: 8, alignItems: 'center' },
  summary: {
    flexDirection: 'row',
    backgroundColor: Colors.surfaceElevated,
    marginHorizontal: 16,
    marginVertical: 8,
    borderRadius: 12,
    paddingVertical: 14,
    paddingHorizontal: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 1,
  },
  summaryItem: { flex: 1, alignItems: 'center' },
  summaryValue: { fontSize: 18, fontWeight: '700', color: Colors.textPrimary },
  summaryLabel: { fontSize: 11, color: Colors.textTertiary, marginTop: 2 },
  summaryDivider: { width: 1, backgroundColor: Colors.borderLight, marginVertical: 4 },
  list: { flex: 1 },
  listContent: { paddingHorizontal: 16, paddingBottom: 24 },
  noPayments: { textAlign: 'center', color: Colors.textTertiary, paddingVertical: 20, fontSize: 14 },
  paymentRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: Colors.borderLight,
    gap: 12,
  },
  dot: { width: 10, height: 10, borderRadius: 5 },
  paymentCard: { fontSize: 14, fontWeight: '600', color: Colors.textPrimary },
  paymentDate: { fontSize: 12, color: Colors.textTertiary, marginTop: 2 },
  paymentAmount: { fontSize: 15, fontWeight: '600', color: Colors.textPrimary },
  paymentStatus: { fontSize: 12, color: Colors.textTertiary, textTransform: 'capitalize', marginTop: 2 },
});
