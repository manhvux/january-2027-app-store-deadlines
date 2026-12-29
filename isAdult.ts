// npx expo install expo-age-range
// Needs the com.apple.developer.declared-age-range entitlement on iOS.
import * as AgeRange from 'expo-age-range';
import { Platform } from 'react-native';

export async function isAdult(): Promise<'yes' | 'no' | 'unknown'> {
  if (Platform.OS === 'web') return 'unknown';
  if (Platform.OS === 'ios' && parseInt(String(Platform.Version), 10) < 26) return 'unknown';
  try {
    if (Platform.OS === 'android' && (await AgeRange.requestAgeSignalsAccessAsync()) !== 'SHARED') return 'unknown';
    const { lowerBound, upperBound } = await AgeRange.requestAgeRangeAsync({ threshold1: 18 });
    if (lowerBound == null && upperBound == null) return 'unknown';
    return lowerBound != null && lowerBound >= 18 ? 'yes' : 'no';
  } catch {
    return 'unknown'; // they said no, or the phone couldn't answer
  }
}
