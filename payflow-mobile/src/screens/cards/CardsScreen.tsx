import { useEffect, useState } from 'react';
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
  ActivityIndicator,
  Alert,
  Modal,
  ScrollView,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { CardsScreenProps } from '../../navigation/types';
import { useCardsStore } from '../../store/cardsStore';
import { cardService } from '../../services/cardService';
import { CreditCard } from '../../types';
import { Colors, urgencyColor, urgencyBackground } from '../../constants/colors';
import AddCardScreen from './AddCardScreen';

function urgencyLabel(urgency: CreditCard['urgency'], days: number | null): string {
  if (urgency === 'overdue') return 'Overdue';
  if (days === 0) return 'Due today';
  if (days === 1) return 'Due tomorrow';
  if (days !== null) return `Due in ${days}d`;
  return '';
}

function CardItem({ card, onDelete }: { card: CreditCard; onDelete: (id: string) => void }) {
  const color = urgencyColor(card.urgency);
  const bg = urgencyBackground(card.urgency);
  const label = urgencyLabel(card.urgency, card.daysUntilDue);

  return (
    <View style={styles.card}>
      <View style={[styles.urgencyBar, { backgroundColor: color }]} />
      <View style={styles.cardBody}>
        <View style={styles.cardHeader}>
          <View style={{ flex: 1 }}>
            <Text style={styles.cardName}>{card.cardName}</Text>
            <Text style={styles.issuer}>{card.issuer}</Text>
          </View>
          {label ? (
            <View style={[styles.badge, { backgroundColor: bg }]}>
              <Text style={[styles.badgeText, { color }]}>{label}</Text>
            </View>
          ) : null}
        </View>
        <View style={styles.cardFooter}>
          {card.minimumPayment !== null && (
            <Text style={styles.amount}>Min ${card.minimumPayment.toFixed(2)}</Text>
          )}
          {card.nextDueDate && (
            <Text style={styles.dueDate}>
              Due {new Date(card.nextDueDate + 'T00:00:00').toLocaleDateString('en-CA', { month: 'short', day: 'numeric' })}
            </Text>
          )}
          <TouchableOpacity onPress={() => onDelete(card.id)} hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}>
            <Ionicons name="trash-outline" size={18} color={Colors.textTertiary} />
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}

export default function CardsScreen(_props: CardsScreenProps) {
  const { cards, loading, fetch, removeCard } = useCardsStore();
  const [showAddModal, setShowAddModal] = useState(false);

  useEffect(() => {
    fetch();
  }, [fetch]);

  const handleDelete = (id: string) => {
    Alert.alert('Delete card', 'Remove this card and cancel its pending payments?', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Delete',
        style: 'destructive',
        onPress: async () => {
          try {
            await cardService.remove(id);
            removeCard(id);
          } catch {
            Alert.alert('Error', 'Could not delete card. Please try again.');
          }
        },
      },
    ]);
  };

  if (loading && cards.length === 0) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color={Colors.primary} />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      {cards.length === 0 ? (
        <View style={styles.empty}>
          <Ionicons name="card-outline" size={56} color={Colors.textDisabled} />
          <Text style={styles.emptyTitle}>No cards yet</Text>
          <Text style={styles.emptyBody}>Add your first credit card to start tracking payments.</Text>
        </View>
      ) : (
        <FlatList
          data={cards}
          keyExtractor={(c) => c.id}
          renderItem={({ item }) => <CardItem card={item} onDelete={handleDelete} />}
          contentContainerStyle={styles.list}
          showsVerticalScrollIndicator={false}
        />
      )}

      <TouchableOpacity style={styles.fab} onPress={() => setShowAddModal(true)}>
        <Ionicons name="add" size={28} color={Colors.textInverse} />
      </TouchableOpacity>

      <Modal visible={showAddModal} animationType="slide" presentationStyle="pageSheet">
        <AddCardScreen onClose={() => setShowAddModal(false)} />
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  list: { padding: 16, gap: 12 },
  card: {
    flexDirection: 'row',
    backgroundColor: Colors.surfaceElevated,
    borderRadius: 12,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 6,
    elevation: 2,
  },
  urgencyBar: { width: 4 },
  cardBody: { flex: 1, padding: 14 },
  cardHeader: { flexDirection: 'row', alignItems: 'flex-start', marginBottom: 10 },
  cardName: { fontSize: 16, fontWeight: '600', color: Colors.textPrimary },
  issuer: { fontSize: 13, color: Colors.textTertiary, marginTop: 2 },
  badge: { borderRadius: 6, paddingHorizontal: 8, paddingVertical: 3, marginLeft: 8 },
  badgeText: { fontSize: 12, fontWeight: '600' },
  cardFooter: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  amount: { fontSize: 14, color: Colors.textSecondary, flex: 1 },
  dueDate: { fontSize: 13, color: Colors.textTertiary },
  empty: { flex: 1, justifyContent: 'center', alignItems: 'center', paddingHorizontal: 40 },
  emptyTitle: { fontSize: 18, fontWeight: '600', color: Colors.textPrimary, marginTop: 16, marginBottom: 8 },
  emptyBody: { fontSize: 14, color: Colors.textSecondary, textAlign: 'center', lineHeight: 20 },
  fab: {
    position: 'absolute',
    bottom: 24,
    right: 24,
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: Colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: Colors.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.35,
    shadowRadius: 8,
    elevation: 6,
  },
});
