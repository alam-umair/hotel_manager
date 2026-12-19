import { Link } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Pressable, ScrollView, StyleSheet, Text, View, useWindowDimensions } from 'react-native';
import { useAppData } from '../context/AppDataContext';

const footerLinks = [
  { label: 'About us', href: '/about' },
  { label: 'Our stays', href: '/stays' },
  { label: 'Contact', href: '/contact' },
];

function Brand({ footer = false }) {
  return (
    <Link href="/" asChild>
      <Pressable accessibilityRole="link" accessibilityLabel="haven home" style={styles.brand}>
        <View style={[styles.brandMark, footer && styles.footerBrandMark]}>
          <Text style={[styles.brandMarkText, footer && styles.footerBrandMarkText]}>h</Text>
        </View>
        <Text style={[styles.brandName, footer && styles.footerBrandName]}>haven</Text>
      </Pressable>
    </Link>
  );
}

function NavLink({ href, children, light = false }) {
  return (
    <Link href={href} asChild>
      <Pressable accessibilityRole="link" style={styles.navLink}>
        <Text style={[styles.navLinkText, light && styles.footerLinkText]}>{children}</Text>
      </Pressable>
    </Link>
  );
}

function Header({ isWide }) {
  const { user } = useAppData();
  return (
    <View style={styles.header}>
      <Brand />
      {isWide && (
        <View style={styles.nav}>
          {footerLinks.map((item) => (
            <NavLink href={item.href} key={item.href}>{item.label}</NavLink>
          ))}
        </View>
      )}
      <Link href={user ? '/bookings' : '/sign-in'} asChild>
        <Pressable accessibilityRole="link" style={styles.accountButton}>
          <Text style={styles.accountButtonText}>{user ? 'My bookings' : 'Sign in'}</Text>
        </Pressable>
      </Link>
    </View>
  );
}

function Footer({ isWide }) {
  return (
    <View style={styles.footer}>
      <View style={[styles.footerInner, isWide && styles.footerInnerWide]}>
        <View style={styles.footerTop}>
          <View>
            <Brand footer />
            <Text style={styles.footerDescription}>
              Good places. Good people. Better getaways.
            </Text>
          </View>
          <View style={styles.footerLinks}>
            {footerLinks.map((item) => (
              <NavLink href={item.href} key={item.href} light>{item.label}</NavLink>
            ))}
          </View>
        </View>
        <View style={styles.footerDivider} />
        <Text style={styles.copyright}>© 2025 haven stays. Made for getting away.</Text>
      </View>
    </View>
  );
}

export default function SiteLayout({ children }) {
  const { width } = useWindowDimensions();
  const isWide = width >= 760;

  return (
    <SafeAreaView edges={['top']} style={styles.safeArea}>
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        <View style={[styles.content, isWide && styles.contentWide]}>
          <Header isWide={isWide} />
          {children}
        </View>
        <Footer isWide={isWide} />
      </ScrollView>
    </SafeAreaView>
  );
}

export const pageStyles = StyleSheet.create({
  page: {
    paddingTop: 32,
    paddingBottom: 52,
  },
  narrowPage: {
    width: '100%',
    maxWidth: 760,
    alignSelf: 'center',
  },
  eyebrow: {
    marginBottom: 10,
    color: '#718277',
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 1.8,
  },
  pageTitle: {
    color: '#24382F',
    fontSize: 38,
    lineHeight: 44,
    fontWeight: '600',
    letterSpacing: -1.4,
  },
  pageDescription: {
    maxWidth: 610,
    marginTop: 12,
    color: '#717770',
    fontSize: 15,
    lineHeight: 24,
  },
  sectionTitle: {
    marginBottom: 12,
    color: '#2A3D33',
    fontSize: 22,
    fontWeight: '600',
    letterSpacing: -0.5,
  },
  bodyText: {
    color: '#687269',
    fontSize: 14,
    lineHeight: 23,
  },
  panel: {
    padding: 22,
    borderRadius: 18,
    backgroundColor: '#EFF1EB',
  },
  primaryButton: {
    minHeight: 48,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 22,
    borderRadius: 12,
    backgroundColor: '#29483A',
  },
  primaryButtonText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '600',
  },
  textInput: {
    minHeight: 50,
    paddingHorizontal: 14,
    borderWidth: 1,
    borderColor: '#E1E3DD',
    borderRadius: 11,
    backgroundColor: '#FFFFFF',
    color: '#2D3C32',
    fontSize: 14,
  },
  helperText: {
    color: '#798279',
    fontSize: 12,
    lineHeight: 18,
  },
  errorText: {
    color: '#A13B32',
    fontSize: 13,
    lineHeight: 19,
  },
});

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#FAF9F6',
  },
  scrollContent: {
    flexGrow: 1,
  },
  content: {
    width: '100%',
    maxWidth: 1180,
    alignSelf: 'center',
    paddingHorizontal: 22,
  },
  contentWide: {
    paddingHorizontal: 32,
  },
  header: {
    minHeight: 78,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderBottomWidth: 1,
    borderBottomColor: '#EBEBE5',
  },
  brand: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 9,
  },
  brandMark: {
    width: 34,
    height: 34,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 11,
    backgroundColor: '#24483C',
  },
  brandMarkText: {
    color: '#F6F4ED',
    fontSize: 24,
    lineHeight: 28,
    fontWeight: '700',
    fontStyle: 'italic',
  },
  brandName: {
    color: '#21372E',
    fontSize: 23,
    fontWeight: '700',
    letterSpacing: -1,
  },
  nav: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 30,
    marginLeft: 'auto',
    marginRight: 30,
  },
  navLink: {
    paddingVertical: 8,
  },
  navLinkText: {
    color: '#59665C',
    fontSize: 13,
    fontWeight: '500',
  },
  accountButton: {
    paddingVertical: 10,
    paddingHorizontal: 17,
    borderWidth: 1,
    borderColor: '#DADDD5',
    borderRadius: 24,
  },
  accountButtonText: {
    color: '#34443A',
    fontSize: 13,
    fontWeight: '600',
  },
  footer: {
    width: '100%',
    paddingHorizontal: 22,
    paddingTop: 31,
    paddingBottom: 25,
    backgroundColor: '#243B31',
  },
  footerInner: {
    width: '100%',
    maxWidth: 1116,
    alignSelf: 'center',
  },
  footerInnerWide: {
    paddingHorizontal: 0,
  },
  footerTop: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 20,
  },
  footerBrandMark: {
    width: 29,
    height: 29,
    borderRadius: 9,
    backgroundColor: '#F0F0E7',
  },
  footerBrandMarkText: {
    color: '#29483A',
    fontSize: 21,
    lineHeight: 24,
  },
  footerBrandName: {
    color: '#F5F4ED',
    fontSize: 21,
  },
  footerDescription: {
    marginTop: 10,
    color: '#CBD2C9',
    fontSize: 12,
  },
  footerLinks: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 22,
  },
  footerLinkText: {
    color: '#F2F1E9',
  },
  footerDivider: {
    height: 1,
    marginTop: 22,
    backgroundColor: '#53675B',
  },
  copyright: {
    marginTop: 14,
    color: '#B5C0B5',
    fontSize: 10,
  },
});
