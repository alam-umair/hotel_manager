import { StyleSheet, Text, View, useWindowDimensions } from 'react-native';
import SiteLayout, { pageStyles } from '../components/SiteLayout';

const values = [
  {
    title: 'Places with a point of view',
    text: 'We look for character, considered details, and a real connection to the place around you.',
  },
  {
    title: 'A little more personal',
    text: 'Small touches and warm hospitality turn a room for the night into a stay worth remembering.',
  },
  {
    title: 'Travel at your own pace',
    text: 'From slow mornings by the sea to late city nights, the best trip is the one that feels like yours.',
  },
];

export default function AboutPage() {
  const { width } = useWindowDimensions();
  const isWide = width >= 760;

  return (
    <SiteLayout>
      <View style={[pageStyles.page, pageStyles.narrowPage, styles.page]}>
        <Text style={pageStyles.eyebrow}>A NOTE FROM HAVEN</Text>
        <Text style={pageStyles.pageTitle}>Travel should feel like finding your place.</Text>
        <Text style={pageStyles.pageDescription}>
          Haven brings together independent stays with a little more heart: thoughtful spaces,
          generous hosts, and a sense of somewhere that stays with you.
        </Text>

        <View style={styles.storyPanel}>
          <Text style={styles.storyEyebrow}>WHY WE DO IT</Text>
          <Text style={styles.storyTitle}>The best stays become part of the story.</Text>
          <Text style={pageStyles.bodyText}>
            We started haven with a simple idea: finding somewhere to stay should be just as
            inspiring as deciding where to go. So we focus on places that make you feel connected
            to a city, a coastline, a quiet stretch of mountains, or simply the people you came
            with.
          </Text>
        </View>

        <Text style={styles.valuesTitle}>A few things we believe</Text>
        <View style={[styles.values, isWide && styles.valuesWide]}>
          {values.map((value, index) => (
            <View key={value.title} style={[styles.valueCard, isWide && styles.valueCardWide]}>
              <Text style={styles.valueNumber}>0{index + 1}</Text>
              <Text style={styles.valueTitle}>{value.title}</Text>
              <Text style={pageStyles.bodyText}>{value.text}</Text>
            </View>
          ))}
        </View>
      </View>
    </SiteLayout>
  );
}

const styles = StyleSheet.create({
  page: {
    paddingTop: 44,
  },
  storyPanel: {
    marginTop: 34,
    padding: 25,
    borderRadius: 19,
    backgroundColor: '#EFF1EB',
  },
  storyEyebrow: {
    marginBottom: 9,
    color: '#718277',
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 1.5,
  },
  storyTitle: {
    maxWidth: 430,
    marginBottom: 10,
    color: '#2A3D33',
    fontSize: 23,
    lineHeight: 30,
    fontWeight: '600',
  },
  valuesTitle: {
    marginTop: 40,
    marginBottom: 16,
    color: '#2A3D33',
    fontSize: 21,
    fontWeight: '600',
  },
  values: {
    gap: 13,
  },
  valuesWide: {
    flexDirection: 'row',
  },
  valueCard: {
    flex: 1,
    minWidth: 0,
    padding: 19,
    borderWidth: 1,
    borderColor: '#E8E8E1',
    borderRadius: 16,
    backgroundColor: '#FFFFFF',
  },
  valueCardWide: {
    minHeight: 178,
  },
  valueNumber: {
    marginBottom: 12,
    color: '#82927E',
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 1,
  },
  valueTitle: {
    marginBottom: 8,
    color: '#2A3D33',
    fontSize: 15,
    fontWeight: '600',
  },
});
