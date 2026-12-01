import { Redirect, router } from 'expo-router';
import { Pressable, SafeAreaView, StyleSheet, Text, View } from 'react-native';
import { useAuth } from '../providers/AuthProvider';
import { DDA_ENGLISH_FONT } from '../theme/fonts';
import { DDAPageTemplate } from '../components/dda/DDAPageTemplates';

export default function DDAScreen() {
  const { isAuthenticated } = useAuth();
  if (!isAuthenticated) return <Redirect href="/" />;

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        <Pressable onPress={() => router.back()} style={styles.backButton}>
          <Text style={styles.backText}>‹  Dashboard</Text>
        </Pressable>
        <View style={styles.accent} />
        <Text style={styles.title}>DDA</Text>
        <Text style={styles.subtitle}>Dubai Development Authority</Text>
        <DDAPageTemplate />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: '#07111f' },
  container: { alignItems: 'flex-start', flex: 1, padding: 24 },
  backButton: { alignSelf: 'flex-start', marginBottom: 64, marginTop: 16 },
  backText: { color: '#a7b5c8', fontFamily: DDA_ENGLISH_FONT, fontSize: 16, fontWeight: '700' },
  accent: { backgroundColor: '#8ca7ff', borderRadius: 4, height: 6, marginBottom: 22, width: 48 },
  title: { color: '#fff', fontFamily: DDA_ENGLISH_FONT, fontSize: 44, fontWeight: '800', textAlign: 'left' },
  subtitle: { color: '#a7b5c8', fontFamily: DDA_ENGLISH_FONT, fontSize: 17, lineHeight: 25, marginTop: 10, textAlign: 'left' },
  placeholder: { alignItems: 'flex-start', backgroundColor: '#102237', borderColor: '#1e3953', borderRadius: 20, borderWidth: 1, marginTop: 42, padding: 22, width: '100%' },
  placeholderLabel: { color: '#dce7f2', fontFamily: DDA_ENGLISH_FONT, fontSize: 18, fontWeight: '800', textAlign: 'left' },
  placeholderText: { color: '#8ea2b8', fontFamily: DDA_ENGLISH_FONT, fontSize: 15, lineHeight: 22, marginTop: 8, textAlign: 'left' },
});
