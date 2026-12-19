import { Link, router, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import SiteLayout, { pageStyles } from '../components/SiteLayout';
import { useAppData } from '../context/AppDataContext';

export default function SignInPage() {
  const { next } = useLocalSearchParams();
  const { isReady, signIn, storageError, user } = useAppData();
  const [email, setEmail] = useState('admin@haven.com');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const destination =
    typeof next === 'string' && next.startsWith('/hotel/') ? next : '/bookings';

  const handleSignIn = async () => {
    setError('');
    setIsSubmitting(true);
    try {
      const signedIn = await signIn(email, password);
      if (!signedIn) {
        setError('That email and password do not match the demo admin account.');
        return;
      }
      router.replace(destination);
    } catch (signInError) {
      setError(
        signInError instanceof Error
          ? signInError.message
          : 'The demo sign-in could not be saved on this device.',
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <SiteLayout>
      <View style={[pageStyles.page, pageStyles.narrowPage, styles.page]}>
        <View style={styles.card}>
          <Text style={pageStyles.eyebrow}>WELCOME BACK</Text>
          <Text style={styles.title}>Sign in to haven</Text>
          <Text style={styles.intro}>Access your saved demo bookings and stays.</Text>

          {user ? (
            <View style={styles.signedInPanel}>
              <Text style={styles.signedInText}>You’re signed in as {user.name}.</Text>
              <Link href="/bookings" style={styles.bookingsLink}>View my bookings</Link>
            </View>
          ) : (
            <>
              <View style={styles.demoNotice}>
                <Text style={styles.demoTitle}>Demo admin account</Text>
                <Text style={styles.demoText}>
                  Email: admin@haven.com{'\n'}Password: admin
                </Text>
                <Text style={styles.warning}>
                  Demo only: this client-side sign-in is not secure and is not for real accounts.
                </Text>
              </View>

              <Text style={styles.label}>Email address</Text>
              <TextInput
                accessibilityLabel="Email address"
                autoCapitalize="none"
                autoComplete="email"
                keyboardType="email-address"
                onChangeText={setEmail}
                style={pageStyles.textInput}
                value={email}
              />
              <Text style={styles.label}>Password</Text>
              <TextInput
                accessibilityLabel="Password"
                autoCapitalize="none"
                autoComplete="current-password"
                onChangeText={setPassword}
                onSubmitEditing={handleSignIn}
                secureTextEntry
                style={pageStyles.textInput}
                value={password}
              />

              {storageError ? <Text style={pageStyles.errorText}>{storageError}</Text> : null}
              {error ? <Text style={pageStyles.errorText}>{error}</Text> : null}
              <Pressable
                accessibilityRole="button"
                disabled={!isReady || isSubmitting}
                onPress={handleSignIn}
                style={[
                  pageStyles.primaryButton,
                  (!isReady || isSubmitting) && styles.disabledButton,
                ]}
              >
                <Text style={pageStyles.primaryButtonText}>
                  {!isReady ? 'Loading…' : isSubmitting ? 'Signing in…' : 'Sign in as admin'}
                </Text>
              </Pressable>
              <Text style={pageStyles.helperText}>
                Bookings are stored on this device and belong to the demo admin account.
              </Text>
            </>
          )}
        </View>
      </View>
    </SiteLayout>
  );
}

const styles = StyleSheet.create({
  page: {
    paddingTop: 45,
    paddingBottom: 70,
  },
  card: {
    gap: 11,
    padding: 25,
    borderWidth: 1,
    borderColor: '#E8E8E1',
    borderRadius: 19,
    backgroundColor: '#FFFFFF',
  },
  title: {
    color: '#24382F',
    fontSize: 29,
    fontWeight: '600',
    letterSpacing: -0.8,
  },
  intro: {
    marginBottom: 8,
    color: '#717770',
    fontSize: 13,
    lineHeight: 20,
  },
  demoNotice: {
    marginBottom: 6,
    padding: 15,
    borderRadius: 12,
    backgroundColor: '#EFF1EB',
  },
  demoTitle: {
    marginBottom: 5,
    color: '#30463A',
    fontSize: 13,
    fontWeight: '700',
  },
  demoText: {
    color: '#48594E',
    fontSize: 12,
    lineHeight: 19,
  },
  warning: {
    marginTop: 8,
    color: '#777E73',
    fontSize: 11,
    lineHeight: 17,
  },
  label: {
    marginTop: 3,
    color: '#405146',
    fontSize: 12,
    fontWeight: '600',
  },
  disabledButton: {
    opacity: 0.6,
  },
  signedInPanel: {
    gap: 10,
    marginTop: 8,
    padding: 16,
    borderRadius: 12,
    backgroundColor: '#EFF5EF',
  },
  signedInText: {
    color: '#385D40',
    fontSize: 13,
  },
  bookingsLink: {
    color: '#385D40',
    fontSize: 13,
    fontWeight: '700',
  },
});
