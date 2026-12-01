import { Redirect, router } from 'expo-router';
import { useState } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  SafeAreaView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { useAuth } from '../providers/AuthProvider';
import { DDA_ENGLISH_FONT } from '../theme/fonts';

export default function LoginScreen() {
  const { isAuthenticated, login } = useAuth();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [hasError, setHasError] = useState(false);

  if (isAuthenticated) {
    return <Redirect href="/home" />;
  }

  function handleLogin() {
    const success = login(username, password);
    setHasError(!success);
    if (success) {
      router.replace('/home');
    }
  }

  return (
    <SafeAreaView style={styles.safeArea}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        style={styles.container}
      >
        <View style={styles.brandBlock}>
          <Text style={styles.eyebrow}>GITEX GLOBAL</Text>
          <Text style={styles.title}>Gitex 2026</Text>
          <Text style={styles.subtitle}>Your technology command centre.</Text>
        </View>

        <View style={styles.formCard}>
          <Text style={styles.formTitle}>Welcome back</Text>
          <Text style={styles.formSubtitle}>Sign in to access your dashboard.</Text>

          <Text style={styles.label}>Username</Text>
          <TextInput
            autoCapitalize="none"
            autoCorrect={false}
            placeholder="Enter your username"
            placeholderTextColor="#7c8da3"
            style={styles.input}
            value={username}
            onChangeText={(value) => {
              setUsername(value);
              setHasError(false);
            }}
          />

          <Text style={styles.label}>Password</Text>
          <TextInput
            autoCapitalize="none"
            placeholder="Enter your password"
            placeholderTextColor="#7c8da3"
            secureTextEntry
            style={styles.input}
            value={password}
            onChangeText={(value) => {
              setPassword(value);
              setHasError(false);
            }}
            onSubmitEditing={handleLogin}
          />

          {hasError && <Text style={styles.error}>The username or password is incorrect.</Text>}

          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Sign in"
            onPress={handleLogin}
            style={({ pressed }) => [styles.button, pressed && styles.buttonPressed]}
          >
            <Text style={styles.buttonText}>Sign in</Text>
          </Pressable>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: '#07111f' },
  container: { flex: 1, justifyContent: 'center', padding: 24 },
  brandBlock: { alignItems: 'center', marginBottom: 32 },
  eyebrow: { color: '#46e6b0', fontFamily: DDA_ENGLISH_FONT, fontSize: 13, fontWeight: '800', letterSpacing: 3 },
  title: { color: '#fff', fontFamily: DDA_ENGLISH_FONT, fontSize: 42, fontWeight: '800', marginTop: 12, textAlign: 'center' },
  subtitle: { color: '#a7b5c8', fontFamily: DDA_ENGLISH_FONT, fontSize: 17, marginTop: 8, textAlign: 'center' },
  formCard: { alignSelf: 'center', backgroundColor: '#102237', borderColor: '#1e3953', borderRadius: 24, borderWidth: 1, maxWidth: 600, padding: 22, width: '100%' },
  formTitle: { color: '#fff', fontFamily: DDA_ENGLISH_FONT, fontSize: 24, fontWeight: '800', textAlign: 'center' },
  formSubtitle: { color: '#a7b5c8', fontFamily: DDA_ENGLISH_FONT, fontSize: 14, marginBottom: 24, marginTop: 7, textAlign: 'center' },
  label: { color: '#dce7f2', fontFamily: DDA_ENGLISH_FONT, fontSize: 13, fontWeight: '700', marginBottom: 8, marginTop: 14 },
  input: { backgroundColor: '#091827', borderColor: '#28435e', borderRadius: 12, borderWidth: 1, color: '#fff', fontFamily: DDA_ENGLISH_FONT, fontSize: 16, paddingHorizontal: 14, paddingVertical: 14 },
  error: { color: '#ff9b9b', fontFamily: DDA_ENGLISH_FONT, fontSize: 13, marginTop: 14 },
  button: { alignItems: 'center', backgroundColor: '#46e6b0', borderRadius: 12, marginTop: 24, paddingVertical: 15 },
  buttonPressed: { opacity: 0.8 },
  buttonText: { color: '#07111f', fontFamily: DDA_ENGLISH_FONT, fontSize: 16, fontWeight: '800' },
});
