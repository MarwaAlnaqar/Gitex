import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';

export default function App() {
  return (
    <View style={styles.container}>
      <Text style={styles.eyebrow}>GITEX GLOBAL</Text>
      <Text style={styles.title}>Gitex 2026</Text>
      <Text style={styles.subtitle}>The future starts here.</Text>
      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#07111f',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
  },
  eyebrow: {
    color: '#46e6b0',
    fontSize: 14,
    fontWeight: '700',
    letterSpacing: 3,
    marginBottom: 14,
  },
  title: {
    color: '#ffffff',
    fontSize: 48,
    fontWeight: '800',
    textAlign: 'center',
  },
  subtitle: {
    color: '#a7b5c8',
    fontSize: 20,
    marginTop: 12,
  },
});
