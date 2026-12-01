import { Redirect, router } from 'expo-router';
import { Pressable, SafeAreaView, StyleSheet, Text, View } from 'react-native';
import { useAuth } from '../providers/AuthProvider';
import { DDA_ENGLISH_FONT } from '../theme/fonts';

const CARDS = [
  { key: 'tdra', title: 'TDRA', description: 'Telecommunications and Digital Government Regulatory Authority', color: '#46e6b0' },
  { key: 'dda', title: 'DDA', description: 'Dubai Development Authority', color: '#8ca7ff' },
] as const;

export default function HomeScreen() {
  const { isAuthenticated, logout } = useAuth();

  if (!isAuthenticated) {
    return <Redirect href="/" />;
  }

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        <View style={styles.header}>
          <View>
            <Text style={styles.eyebrow}>GITEX 2026</Text>
            <Text style={styles.heading}>Dashboard</Text>
          </View>
          <Pressable onPress={() => { logout(); router.replace('/'); }} style={styles.logoutButton}>
            <Text style={styles.logoutText}>Log out</Text>
          </Pressable>
        </View>

        <Text style={styles.intro}>Choose a workspace to continue.</Text>
        <View style={styles.cards}>
          {CARDS.map((card) => (
            <Pressable
              key={card.key}
              accessibilityRole="button"
              onPress={() => router.push(`/${card.key}`)}
              style={({ pressed }) => [styles.card, pressed && styles.cardPressed]}
            >
              <View style={[styles.cardAccent, { backgroundColor: card.color }]} />
              <Text style={styles.cardTitle}>{card.title}</Text>
              <Text style={styles.cardDescription}>{card.description}</Text>
              <Text style={[styles.openText, { color: card.color }]}>Open workspace  →</Text>
            </Pressable>
          ))}
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: '#07111f' },
  container: { alignItems: 'center',justifyContent: 'center', flex: 1, padding: 24 },
  header: { alignItems: 'center', marginBottom: 32, marginTop: 16, width: '100%' },
  eyebrow: { color: '#46e6b0', fontFamily: DDA_ENGLISH_FONT, fontSize: 12, fontWeight: '800', letterSpacing: 2 },
  heading: { color: '#fff', fontFamily: DDA_ENGLISH_FONT, fontSize: 32, fontWeight: '800', marginTop: 8, textAlign: 'center' },
  logoutButton: { borderColor: '#29435d', borderRadius: 10, borderWidth: 1, marginTop: 16, paddingHorizontal: 13, paddingVertical: 9 },
  logoutText: { color: '#b8c8da', fontFamily: DDA_ENGLISH_FONT, fontSize: 13, fontWeight: '700' },
  intro: { color: '#a7b5c8', fontFamily: DDA_ENGLISH_FONT, fontSize: 16, marginBottom: 20, textAlign: 'center' },
  cards: { alignItems: 'center', flexDirection: 'row', gap: 16, justifyContent: 'center', maxWidth: 760, width: '100%' },
  card: { alignItems: 'flex-start', backgroundColor: '#102237', borderColor: '#1e3953', borderRadius: 20, borderWidth: 1, flex: 1, minHeight: 220, overflow: 'hidden', padding: 22 },
  cardPressed: { opacity: 0.78, transform: [{ scale: 0.99 }] },
  cardAccent: { borderRadius: 4, height: 5, marginBottom: 24, width: 42 },
  cardTitle: { color: '#fff', fontFamily: DDA_ENGLISH_FONT, fontSize: 27, fontWeight: '800', textAlign: 'center' },
  cardDescription: { color: '#a7b5c8', fontFamily: DDA_ENGLISH_FONT, fontSize: 15, lineHeight: 22, marginTop: 8, maxWidth: 290, textAlign: 'center' },
  openText: { fontFamily: DDA_ENGLISH_FONT, fontSize: 14, fontWeight: '800', marginTop: 22, textAlign: 'center' },
});
