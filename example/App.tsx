/**
 * BigDataCloud React Native Client — Example App
 *
 * Fair Use Policy:
 * https://www.bigdatacloud.com/docs/article/fair-use-policy-for-free-client-side-reverse-geocoding-api
 *
 * Only real-time device coordinates are passed to the API.
 * Pre-stored, cached or externally-sourced coordinates are NOT permitted
 * and will result in a 402 error and IP ban.
 */
import React from 'react';
import {
  View, Text, TouchableOpacity, ActivityIndicator,
  StyleSheet, SafeAreaView,
} from 'react-native';
import { useReverseGeocode, useAmIRoaming } from '@bigdatacloudapi/react-native-client';

export default function App() {
  const { data, loading, error, accuracy, refresh } = useReverseGeocode('en');
  const roaming = useAmIRoaming();

  // Always tell the user what accuracy level is in use — never silently use IP-based
  const accuracyLabel = {
    FINE:     '📍 GPS location',
    COARSE:   '📡 Approximate location',
    IP_BASED: '🌐 IP-based location — enable location for better accuracy',
  }[accuracy ?? 'IP_BASED'];

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>BigDataCloud Location</Text>

      {loading ? (
        <ActivityIndicator size="large" color="#d16a35" />
      ) : error ? (
        <Text style={styles.error}>{error.message}</Text>
      ) : data ? (
        <View style={styles.card}>
          <Text style={styles.city}>{data.response.city}</Text>
          <Text style={styles.country}>
            {data.response.principalSubdivision}, {data.response.countryName}
          </Text>
          <Text style={styles.accuracy}>{accuracyLabel}</Text>
        </View>
      ) : null}

      <TouchableOpacity style={styles.button} onPress={refresh}>
        <Text style={styles.buttonText}>Refresh Location</Text>
      </TouchableOpacity>

      {/* Roaming detection */}
      {!roaming.loading && roaming.data && (
        <View style={styles.roaming}>
          <Text style={styles.roamingText}>
            {roaming.data.isRoaming
              ? `Roaming in ${roaming.data.roamingCountryName}`
              : 'Not roaming'}
          </Text>
        </View>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f4f4f5', alignItems: 'center', justifyContent: 'center', padding: 24 },
  title: { fontSize: 22, fontWeight: '700', color: '#18181b', marginBottom: 24 },
  card: { backgroundColor: '#fff', borderRadius: 12, padding: 20, alignItems: 'center', marginBottom: 16, width: '100%' },
  city: { fontSize: 28, fontWeight: '700', color: '#18181b' },
  country: { fontSize: 16, color: '#71717a', marginTop: 4 },
  accuracy: { fontSize: 13, color: '#d16a35', marginTop: 12 },
  button: { backgroundColor: '#d16a35', borderRadius: 10, paddingHorizontal: 24, paddingVertical: 12 },
  buttonText: { color: '#fff', fontWeight: '600', fontSize: 15 },
  roaming: { marginTop: 16, padding: 12, backgroundColor: '#fff', borderRadius: 8 },
  roamingText: { fontSize: 14, color: '#3f3f46' },
  error: { color: '#ef4444', marginBottom: 16 },
});
