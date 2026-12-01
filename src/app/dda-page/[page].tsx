import { Redirect, router, useLocalSearchParams } from 'expo-router';
import { Image, Pressable, SafeAreaView, ScrollView, StyleSheet, Text, View } from 'react-native';
import { DDAContent } from '../../data/ddaContent';
import { DDAPages } from '../../data/ddaPages';
import { useAuth } from '../../providers/AuthProvider';
import { DDA_ARABIC_FONT, DDA_ENGLISH_FONT } from '../../theme/fonts';

type PageContent = (typeof DDAContent)[keyof typeof DDAContent];

export default function DDAContentPage() {
  const { isAuthenticated } = useAuth();
  const { page: pageParam } = useLocalSearchParams<{ page: string }>();
  const pageKey = Array.isArray(pageParam) ? pageParam[0] : pageParam;
  const page = DDAPages.find((item) => item.page_content === pageKey);
  const content = pageKey ? DDAContent[pageKey as keyof typeof DDAContent] : undefined;

  if (!isAuthenticated) return <Redirect href="/" />;

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.screen}>
        <Pressable onPress={() => router.back()} style={styles.backButton}>
          <Text style={styles.backText}>‹  DDA Home</Text>
        </Pressable>
        <PresentationFrame content={content} fallbackName={page?.name ?? 'DDA Page'} />
      </ScrollView>
    </SafeAreaView>
  );
}

function PresentationFrame({ content, fallbackName }: { content?: PageContent; fallbackName: string }) {
  const isVertical = content?.mode === 'vertical';
  const titleEn = content?.title_en ?? fallbackName;
  const titleAr = content?.title_ar;
  const taglineEn = content?.tagline_en;
  const taglineAr = content?.tagline_ar;
  const descriptionEn = content?.desc_en;
  const descriptionAr = content?.desc_ar;
  const featuresEn = content?.key_features_en ?? [];
  const featuresAr = content?.key_features_ar ?? [];

  return (
    <View style={[styles.frame, isVertical ? styles.verticalFrame : styles.horizontalFrame]}>
      <View style={styles.brandRow}>
        <View style={styles.brandBlock}>
          <Image
            accessibilityLabel="Government of Dubai logo"
            source={require('../../../assets/GOVERNMENT_OF_DUBAI_logo.png')}
            style={[styles.governmentLogo, isVertical && styles.verticalLogo]}
          />
        </View>
        <View style={styles.digitalBrand}>
          <Image
            accessibilityLabel="Digital Dubai logo"
            source={require('../../../assets/DIGITAL_DUBAI_logo.png')}
            style={[styles.digitalLogo, isVertical && styles.verticalLogo]}
          />
        </View>
      </View>

      <View style={styles.titleBlock}>
        {!!titleAr && <Text style={styles.titleArabic}>{titleAr}</Text>}
        <Text style={styles.titleEnglish}>{titleEn}</Text>
        {!!taglineAr && <Text style={styles.taglineArabic}>{taglineAr}</Text>}
        {!!taglineEn && <Text style={styles.taglineEnglish}>{taglineEn}</Text>}
      </View>

      {isVertical ? (
        <View style={styles.verticalContent}>
          <InfoPanel language="ar" description={descriptionAr} features={featuresAr} />
          <InfoPanel language="en" description={descriptionEn} features={featuresEn} />
          <ActionArea />
        </View>
      ) : (
        <View style={styles.horizontalContent}>
          <InfoPanel language="en" description={descriptionEn} features={featuresEn} />
          <ActionArea />
          <InfoPanel language="ar" description={descriptionAr} features={featuresAr} />
        </View>
      )}
    </View>
  );
}

function InfoPanel({ language, description, features }: { language: 'en' | 'ar'; description?: string | null; features: readonly string[] }) {
  const isArabic = language === 'ar';
  return (
    <View style={[styles.infoPanel, isArabic && styles.arabicPanel]}>
      {!!description && <Text style={isArabic ? styles.panelDescriptionArabic : styles.panelDescription}>{description}</Text>}
      {!!features.length && (
        <View style={styles.featureList}>
          {features.map((feature) => <Text key={feature} style={isArabic ? styles.featureArabic : styles.feature}>- {feature}</Text>)}
        </View>
      )}
    </View>
  );
}

function ActionArea() {
  return (
    <View style={styles.actionArea}>
      <View style={styles.qrPlaceholder}>
        <View style={styles.qrInner}>
          <Text style={styles.qrText}>QR</Text>
        </View>
      </View>
      <Pressable style={styles.launchButton}>
        <Text style={styles.launchArabic}>إطلاق</Text>
        <Text style={styles.launchEnglish}>LAUNCH</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  safeArea: { backgroundColor: '#eef3f4', flex: 1 },
  screen: { alignItems: 'center', padding: 24 },
  backButton: { alignSelf: 'flex-start', marginBottom: 16 },
  backText: { color: '#172852', fontFamily: DDA_ENGLISH_FONT, fontSize: 16, fontWeight: '700' },
  frame: { backgroundColor: '#fff', borderRadius: 4, overflow: 'hidden', padding: '3%', width: '100%' },
  horizontalFrame: { aspectRatio: 16 / 9, maxWidth: 1280 },
  verticalFrame: { aspectRatio: 9 / 16, maxWidth: 480 },
  brandRow: { alignItems: 'flex-start', flexDirection: 'row', justifyContent: 'space-between', width: '100%' },
  brandBlock: { alignItems: 'flex-start' },
  governmentLogo: { height: 64, resizeMode: 'contain', width: 190 },
  brandArabic: { color: '#172852', fontFamily: DDA_ARABIC_FONT, fontSize: 17, fontWeight: '700' },
  brandEnglish: { color: '#172852', fontFamily: DDA_ENGLISH_FONT, fontSize: 8, fontWeight: '700', letterSpacing: 0.5, marginTop: 2 },
  digitalBrand: { alignItems: 'flex-end' },
  digitalLogo: { height: 64, resizeMode: 'contain', width: 190 },
  verticalLogo: { height: 42, width: 124 },
  digitalArabic: { color: '#172852', fontFamily: DDA_ARABIC_FONT, fontSize: 17, fontWeight: '700' },
  digitalEnglish: { color: '#172852', fontFamily: DDA_ENGLISH_FONT, fontSize: 8, fontWeight: '700', letterSpacing: 0.5, marginTop: 2 },
  titleBlock: { alignItems: 'center', marginHorizontal: '6%', marginTop: '2%' },
  titleArabic: { color: '#172852', fontFamily: DDA_ARABIC_FONT, fontSize: 19, fontWeight: '700', textAlign: 'center' },
  titleEnglish: { color: '#172852', fontFamily: DDA_ENGLISH_FONT, fontSize: 24, fontWeight: '900', textAlign: 'center' },
  taglineArabic: { color: '#172852', fontFamily: DDA_ARABIC_FONT, fontSize: 13, fontWeight: '700', marginTop: 7, textAlign: 'center' },
  taglineEnglish: { color: '#172852', fontFamily: DDA_ENGLISH_FONT, fontSize: 14, fontWeight: '700', marginTop: 3, textAlign: 'center' },
  horizontalContent: { alignItems: 'center', flex: 1, flexDirection: 'row', gap: '4%', justifyContent: 'center', marginTop: '3%' },
  verticalContent: { alignItems: 'center', flex: 1, justifyContent: 'space-between', marginTop: '5%' },
  infoPanel: { backgroundColor: '#fff', borderRadius: 12, flex: 1, maxWidth: 520, padding: 14 },
  arabicPanel: { alignItems: 'flex-end' },
  panelDescription: { backgroundColor: '#236caf', borderRadius: 9, color: '#fff', fontFamily: DDA_ENGLISH_FONT, fontSize: 11, fontWeight: '700', lineHeight: 15, padding: 11 },
  panelDescriptionArabic: { backgroundColor: '#236caf', borderRadius: 9, color: '#fff', fontFamily: DDA_ARABIC_FONT, fontSize: 12, fontWeight: '700', lineHeight: 18, padding: 11, textAlign: 'right', width: '100%' },
  featureList: { marginTop: 8 },
  feature: { color: '#172852', fontFamily: DDA_ENGLISH_FONT, fontSize: 11, lineHeight: 16, marginTop: 2 },
  featureArabic: { color: '#172852', fontFamily: DDA_ARABIC_FONT, fontSize: 12, lineHeight: 18, marginTop: 2, textAlign: 'right' },
  actionArea: { alignItems: 'center', justifyContent: 'center', minWidth: 120 },
  qrPlaceholder: { alignItems: 'center', backgroundColor: '#fff', borderColor: '#172852', borderWidth: 3, height: 76, justifyContent: 'center', width: 76 },
  qrInner: { alignItems: 'center', borderColor: '#172852', borderWidth: 2, height: 52, justifyContent: 'center', width: 52 },
  qrText: { color: '#172852', fontFamily: DDA_ENGLISH_FONT, fontSize: 17, fontWeight: '900' },
  launchButton: { backgroundColor: '#18245e', borderRadius: 4, marginTop: 14, minWidth: 110, paddingHorizontal: 16, paddingVertical: 8 },
  launchArabic: { color: '#fff', fontFamily: DDA_ARABIC_FONT, fontSize: 13, fontWeight: '700', textAlign: 'center' },
  launchEnglish: { color: '#fff', fontFamily: DDA_ENGLISH_FONT, fontSize: 13, fontWeight: '900', textAlign: 'center' },
});
