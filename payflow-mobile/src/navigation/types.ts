import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { BottomTabScreenProps } from '@react-navigation/bottom-tabs';

// Auth stack
export type AuthStackParamList = {
  Login: undefined;
};

// Main tabs
export type MainTabParamList = {
  Calendar: undefined;
  Cards: undefined;
  History: undefined;
  Settings: undefined;
};

// Screen prop helpers
export type LoginScreenProps = NativeStackScreenProps<AuthStackParamList, 'Login'>;

export type CalendarScreenProps = BottomTabScreenProps<MainTabParamList, 'Calendar'>;
export type CardsScreenProps = BottomTabScreenProps<MainTabParamList, 'Cards'>;
export type HistoryScreenProps = BottomTabScreenProps<MainTabParamList, 'History'>;
export type SettingsScreenProps = BottomTabScreenProps<MainTabParamList, 'Settings'>;
