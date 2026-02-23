import { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  ActivityIndicator,
  Alert,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useForm, Controller } from 'react-hook-form';
import { cardService } from '../../services/cardService';
import { useCardsStore } from '../../store/cardsStore';
import { Colors } from '../../constants/colors';

interface FormData {
  cardName: string;
  issuer: string;
  dueDay: string;
  currentBalance: string;
  creditLimit: string;
  minimumPayment: string;
  statementBalance: string;
}

const CANADIAN_BANKS = [
  'TD Bank', 'CIBC', 'RBC', 'BMO', 'Scotiabank',
  'National Bank', 'Desjardins', 'Tangerine', 'PC Financial', 'HSBC',
  'American Express', 'Capital One', 'Simplii Financial', 'EQ Bank', 'Other',
];

interface Props {
  onClose: () => void;
}

export default function AddCardScreen({ onClose }: Props) {
  const [loading, setLoading] = useState(false);
  const [showOptional, setShowOptional] = useState(false);
  const [showBankPicker, setShowBankPicker] = useState(false);
  const addCard = useCardsStore((s) => s.addCard);

  const {
    control,
    handleSubmit,
    setValue,
    watch,
    formState: { errors },
  } = useForm<FormData>({
    defaultValues: {
      cardName: '', issuer: '', dueDay: '', currentBalance: '',
      creditLimit: '', minimumPayment: '', statementBalance: '',
    },
  });

  const issuer = watch('issuer');

  const onSubmit = async (data: FormData) => {
    setLoading(true);
    try {
      const card = await cardService.create({
        cardName: data.cardName.trim(),
        issuer: data.issuer.trim(),
        dueDay: parseInt(data.dueDay, 10),
        currentBalance: parseFloat(data.currentBalance) || 0,
        creditLimit: parseFloat(data.creditLimit) || 0,
        minimumPayment: data.minimumPayment ? parseFloat(data.minimumPayment) : undefined,
        statementBalance: data.statementBalance ? parseFloat(data.statementBalance) : undefined,
      });
      addCard(card);
      onClose();
    } catch (err: any) {
      Alert.alert('Error', err?.response?.data?.error ?? 'Could not add card. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Add Credit Card</Text>
        <TouchableOpacity onPress={onClose}>
          <Ionicons name="close" size={24} color={Colors.textPrimary} />
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.scroll} contentContainerStyle={styles.scrollContent} keyboardShouldPersistTaps="handled">
        <Text style={styles.sectionLabel}>Required Fields</Text>

        <Text style={styles.label}>Card Nickname *</Text>
        <Controller
          control={control}
          name="cardName"
          rules={{ required: 'Nickname is required', maxLength: { value: 50, message: 'Max 50 characters' } }}
          render={({ field: { onChange, value } }) => (
            <TextInput
              style={[styles.input, errors.cardName && styles.inputError]}
              value={value}
              onChangeText={onChange}
              placeholder="e.g., TD Visa"
              placeholderTextColor={Colors.textDisabled}
              autoFocus
            />
          )}
        />
        {errors.cardName && <Text style={styles.errorText}>{errors.cardName.message}</Text>}

        <Text style={[styles.label, { marginTop: 16 }]}>Bank / Issuer *</Text>
        <TouchableOpacity
          style={[styles.input, styles.pickerButton, errors.issuer && styles.inputError]}
          onPress={() => setShowBankPicker(true)}
        >
          <Text style={issuer ? styles.pickerValue : styles.pickerPlaceholder}>
            {issuer || 'Select your bank'}
          </Text>
          <Ionicons name="chevron-down" size={16} color={Colors.textTertiary} />
        </TouchableOpacity>
        <Controller
          control={control}
          name="issuer"
          rules={{ required: 'Please select your bank' }}
          render={() => null}
        />
        {errors.issuer && <Text style={styles.errorText}>{errors.issuer.message}</Text>}

        {showBankPicker && (
          <View style={styles.bankList}>
            {CANADIAN_BANKS.map((bank) => (
              <TouchableOpacity
                key={bank}
                style={styles.bankItem}
                onPress={() => {
                  setValue('issuer', bank, { shouldValidate: true });
                  setShowBankPicker(false);
                }}
              >
                <Text style={[styles.bankItemText, issuer === bank && styles.bankItemSelected]}>{bank}</Text>
              </TouchableOpacity>
            ))}
          </View>
        )}

        <Text style={[styles.label, { marginTop: 16 }]}>Payment Due Day *</Text>
        <Controller
          control={control}
          name="dueDay"
          rules={{
            required: 'Due day is required',
            validate: (v) => {
              const n = parseInt(v, 10);
              return (n >= 1 && n <= 28) || 'Must be between 1 and 28';
            },
          }}
          render={({ field: { onChange, value } }) => (
            <TextInput
              style={[styles.input, errors.dueDay && styles.inputError]}
              value={value}
              onChangeText={onChange}
              keyboardType="number-pad"
              placeholder="e.g., 15"
              placeholderTextColor={Colors.textDisabled}
            />
          )}
        />
        {errors.dueDay && <Text style={styles.errorText}>{errors.dueDay.message}</Text>}

        <Text style={[styles.label, { marginTop: 16 }]}>Current Balance *</Text>
        <Controller
          control={control}
          name="currentBalance"
          rules={{ required: 'Current balance is required' }}
          render={({ field: { onChange, value } }) => (
            <TextInput
              style={[styles.input, errors.currentBalance && styles.inputError]}
              value={value}
              onChangeText={onChange}
              keyboardType="decimal-pad"
              placeholder="0.00"
              placeholderTextColor={Colors.textDisabled}
            />
          )}
        />
        {errors.currentBalance && <Text style={styles.errorText}>{errors.currentBalance.message}</Text>}

        <Text style={[styles.label, { marginTop: 16 }]}>Credit Limit *</Text>
        <Controller
          control={control}
          name="creditLimit"
          rules={{ required: 'Credit limit is required' }}
          render={({ field: { onChange, value } }) => (
            <TextInput
              style={[styles.input, errors.creditLimit && styles.inputError]}
              value={value}
              onChangeText={onChange}
              keyboardType="decimal-pad"
              placeholder="5000.00"
              placeholderTextColor={Colors.textDisabled}
            />
          )}
        />
        {errors.creditLimit && <Text style={styles.errorText}>{errors.creditLimit.message}</Text>}

        {/* Optional fields */}
        <TouchableOpacity
          style={styles.optionalToggle}
          onPress={() => setShowOptional((v) => !v)}
        >
          <Text style={styles.optionalToggleText}>Optional Details</Text>
          <Ionicons name={showOptional ? 'chevron-up' : 'chevron-down'} size={16} color={Colors.primary} />
        </TouchableOpacity>

        {showOptional && (
          <View>
            <Text style={styles.label}>Minimum Payment</Text>
            <Controller
              control={control}
              name="minimumPayment"
              render={({ field: { onChange, value } }) => (
                <TextInput
                  style={styles.input}
                  value={value}
                  onChangeText={onChange}
                  keyboardType="decimal-pad"
                  placeholder="25.00"
                  placeholderTextColor={Colors.textDisabled}
                />
              )}
            />

            <Text style={[styles.label, { marginTop: 16 }]}>Statement Balance</Text>
            <Controller
              control={control}
              name="statementBalance"
              render={({ field: { onChange, value } }) => (
                <TextInput
                  style={styles.input}
                  value={value}
                  onChangeText={onChange}
                  keyboardType="decimal-pad"
                  placeholder="150.00"
                  placeholderTextColor={Colors.textDisabled}
                />
              )}
            />
          </View>
        )}

        <TouchableOpacity
          style={[styles.submitButton, loading && styles.buttonDisabled]}
          onPress={handleSubmit(onSubmit)}
          disabled={loading}
        >
          {loading ? (
            <ActivityIndicator color={Colors.textInverse} />
          ) : (
            <Text style={styles.submitButtonText}>Add Card</Text>
          )}
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: Colors.borderLight,
  },
  headerTitle: { fontSize: 18, fontWeight: '700', color: Colors.textPrimary },
  scroll: { flex: 1 },
  scrollContent: { padding: 20, paddingBottom: 40 },
  sectionLabel: {
    fontSize: 12,
    fontWeight: '700',
    color: Colors.textTertiary,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
    marginBottom: 16,
  },
  label: { fontSize: 14, fontWeight: '600', color: Colors.textPrimary, marginBottom: 6 },
  input: {
    borderWidth: 1,
    borderColor: Colors.borderMedium,
    borderRadius: 10,
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: 15,
    color: Colors.textPrimary,
    backgroundColor: Colors.surfaceElevated,
  },
  inputError: { borderColor: Colors.danger },
  errorText: { fontSize: 12, color: Colors.danger, marginTop: 4 },
  pickerButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  pickerValue: { fontSize: 15, color: Colors.textPrimary },
  pickerPlaceholder: { fontSize: 15, color: Colors.textDisabled },
  bankList: {
    borderWidth: 1,
    borderColor: Colors.borderLight,
    borderRadius: 10,
    marginTop: 4,
    backgroundColor: Colors.background,
    maxHeight: 220,
    overflow: 'hidden',
  },
  bankItem: { paddingHorizontal: 14, paddingVertical: 11, borderBottomWidth: 1, borderBottomColor: Colors.borderLight },
  bankItemText: { fontSize: 14, color: Colors.textPrimary },
  bankItemSelected: { color: Colors.primary, fontWeight: '600' },
  optionalToggle: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 24,
    marginBottom: 16,
    paddingVertical: 10,
    borderTopWidth: 1,
    borderTopColor: Colors.borderLight,
  },
  optionalToggleText: { fontSize: 14, fontWeight: '600', color: Colors.primary },
  submitButton: {
    backgroundColor: Colors.primary,
    borderRadius: 10,
    paddingVertical: 14,
    alignItems: 'center',
    marginTop: 28,
  },
  buttonDisabled: { opacity: 0.6 },
  submitButtonText: { color: Colors.textInverse, fontSize: 16, fontWeight: '600' },
});
