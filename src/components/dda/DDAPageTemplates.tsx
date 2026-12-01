import { router } from 'expo-router';
import { Platform, Pressable, StyleSheet, Text, View } from 'react-native';
import { DDAPages, DDAPage } from '../../data/ddaPages';
import { DDA_ENGLISH_FONT } from '../../theme/fonts';

function openPage(page: DDAPage) {
  router.push({ pathname: '/dda-page/[page]', params: { page: page.page_content } });
}

function PageCard({ page, compact = false }: { page: DDAPage; compact?: boolean }) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={`Open ${page.name}`}
      onPress={() => openPage(page)}
      style={({ pressed }) => [styles.card, compact && styles.compactCard, pressed && styles.cardPressed]}
    >
      <Text style={styles.cardNumber}>{String(DDAPages.indexOf(page) + 1).padStart(2, '0')}</Text>
      <Text style={styles.cardTitle}>{page.name}</Text>
      <Text style={styles.cardArrow}>Open  →</Text>
    </Pressable>
  );
}

export function DDAWebTemplate() {
  return (
    <View style={styles.webGrid}>
      {DDAPages.map((page) => <PageCard key={page.page_content} page={page} />)}
    </View>
  );
}

export function DDAAppTemplate() {
  return (
    <View style={styles.appList}>
      {DDAPages.map((page) => <PageCard compact key={page.page_content} page={page} />)}
    </View>
  );
}

export function DDAPageTemplate() {
  return Platform.OS === 'web' ? <DDAWebTemplate /> : <DDAAppTemplate />;
}

const styles = StyleSheet.create({
  webGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 16, justifyContent: 'center', maxWidth: 1100, width: '100%' },
  appList: { gap: 12, width: '100%' },
  card: { backgroundColor: '#102237', borderColor: '#1e3953', borderRadius: 18, borderWidth: 1, minHeight: 150, padding: 20, width: 300 },
  compactCard: { alignItems: 'center', flexDirection: 'row', minHeight: 76, padding: 16, width: '100%' },
  cardPressed: { opacity: 0.78, transform: [{ scale: 0.99 }] },
  cardNumber: { color: '#46e6b0', fontFamily: DDA_ENGLISH_FONT, fontSize: 13, fontWeight: '800', letterSpacing: 1 },
  cardTitle: { color: '#fff', flex: 1, fontFamily: DDA_ENGLISH_FONT, fontSize: 17, fontWeight: '700', lineHeight: 23, marginTop: 16 },
  cardArrow: { color: '#8ca7ff', fontFamily: DDA_ENGLISH_FONT, fontSize: 13, fontWeight: '700', marginTop: 14 },
});
