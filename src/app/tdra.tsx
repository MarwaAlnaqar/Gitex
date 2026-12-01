import { Redirect, router } from 'expo-router';
import { Pressable, SafeAreaView, StyleSheet, Text, View } from 'react-native';
import { useAuth } from '../providers/AuthProvider';
import { DDA_ENGLISH_FONT } from '../theme/fonts';

export default function TDRAСreen() {
  const { isAuthenticated } = useAuth();
  if (!isAuthenticated) return <Redirect href="/" />;

  return <Workspace title="TDRA" subtitle="Telecommunications and Digital Government Regulatory Authority" accent="#46e6b0" />;
}

function Workspace({ title, subtitle, accent }: { title: string; subtitle: string; accent: string }) {
  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        <Pressable onPress={() => router.back()} style={styles.backButton}>
          <Text style={styles.backText}>‹  Dashboard</Text>
        </Pressable>
        <View style={[styles.accent, { backgroundColor: accent }]} />
        <Text style={styles.title}>{title}</Text>
        <Text style={styles.subtitle}>{subtitle}</Text>
        <View style={styles.placeholder}>
          <Text style={styles.placeholderLabel}>Workspace ready</Text>
          <Text style={styles.placeholderText}>Your {title} content and tools will appear here.</Text>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: '#07111f' },
  container: { alignItems: 'flex-start', flex: 1, padding: 24 },
  backButton: { alignSelf: 'flex-start', marginBottom: 64, marginTop: 16 },
  backText: { color: '#a7b5c8', fontFamily: DDA_ENGLISH_FONT, fontSize: 16, fontWeight: '700' },
  accent: { borderRadius: 4, height: 6, marginBottom: 22, width: 48 },
  title: { color: '#fff', fontFamily: DDA_ENGLISH_FONT, fontSize: 44, fontWeight: '800', textAlign: 'left' },
  subtitle: { color: '#a7b5c8', fontFamily: DDA_ENGLISH_FONT, fontSize: 17, lineHeight: 25, marginTop: 10, textAlign: 'left' },
  placeholder: { alignItems: 'flex-start', backgroundColor: '#102237', borderColor: '#1e3953', borderRadius: 20, borderWidth: 1, marginTop: 42, padding: 22, width: '100%' },
  placeholderLabel: { color: '#dce7f2', fontFamily: DDA_ENGLISH_FONT, fontSize: 18, fontWeight: '800', textAlign: 'left' },
  placeholderText: { color: '#8ea2b8', fontFamily: DDA_ENGLISH_FONT, fontSize: 15, lineHeight: 22, marginTop: 8, textAlign: 'left' },
});
