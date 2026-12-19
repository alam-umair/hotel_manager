import { useState } from 'react';
import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import SiteLayout, { pageStyles } from '../components/SiteLayout';

export default function ContactPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [notice, setNotice] = useState('');

  const sendMessage = () => {
    if (!name.trim() || !email.trim() || !message.trim()) {
      setNotice('Please fill in your name, email, and message.');
      return;
    }

    setNotice(
      'Thanks for reaching out. This demo is not connected to a mail service, so your message was not sent.',
    );
  };

  return (
    <SiteLayout>
      <View style={[pageStyles.page, pageStyles.narrowPage, styles.page]}>
        <Text style={pageStyles.eyebrow}>WE’RE HERE TO HELP</Text>
        <Text style={pageStyles.pageTitle}>Let’s talk about your next stay.</Text>
        <Text style={pageStyles.pageDescription}>
          Have a question about a place or need a hand planning? Send us a note.
        </Text>

        <View style={styles.form}>
          <Text style={styles.label}>Your name</Text>
          <TextInput
            accessibilityLabel="Your name"
            onChangeText={setName}
            placeholder="Name"
            style={pageStyles.textInput}
            value={name}
          />
          <Text style={styles.label}>Email address</Text>
          <TextInput
            accessibilityLabel="Email address"
            autoCapitalize="none"
            keyboardType="email-address"
            onChangeText={setEmail}
            placeholder="you@example.com"
            style={pageStyles.textInput}
            value={email}
          />
          <Text style={styles.label}>How can we help?</Text>
          <TextInput
            accessibilityLabel="Your message"
            multiline
            onChangeText={setMessage}
            placeholder="Write your message..."
            style={[pageStyles.textInput, styles.messageInput]}
            textAlignVertical="top"
            value={message}
          />
          {notice ? <Text style={styles.notice}>{notice}</Text> : null}
          <Pressable accessibilityRole="button" onPress={sendMessage} style={pageStyles.primaryButton}>
            <Text style={pageStyles.primaryButtonText}>Send a message</Text>
          </Pressable>
          <Text style={pageStyles.helperText}>
            Demo form only. Messages are not transmitted or stored.
          </Text>
        </View>
      </View>
    </SiteLayout>
  );
}

const styles = StyleSheet.create({
  page: {
    paddingTop: 44,
  },
  form: {
    gap: 10,
    marginTop: 30,
    padding: 23,
    borderWidth: 1,
    borderColor: '#E8E8E1',
    borderRadius: 18,
    backgroundColor: '#FFFFFF',
  },
  label: {
    marginTop: 6,
    color: '#405146',
    fontSize: 12,
    fontWeight: '600',
  },
  messageInput: {
    minHeight: 135,
    paddingTop: 13,
  },
  notice: {
    color: '#52685A',
    fontSize: 12,
    lineHeight: 18,
  },
});
