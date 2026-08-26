import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import useTranscriptionStore from '../store/transcriptionStore';

export default function SettingsScreen() {
  const { selectedProvider, targetLanguage, setSelectedProvider, setTargetLanguage } =
    useTranscriptionStore();

  const providers = [
    { id: 'google', name: 'Google Cloud Speech-to-Text', icon: 'google' },
    { id: 'azure', name: 'Azure Speech Services', icon: 'microsoft' },
    { id: 'whisper', name: 'OpenAI Whisper', icon: 'brain' },
  ];

  const languages = [
    { id: 'en', name: 'English' },
    { id: 'hi', name: 'Hindi' },
    { id: 'mr', name: 'Marathi (No Translation)' },
  ];

  return (
    <ScrollView style={styles.container}>
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Speech-to-Text Provider</Text>
        {providers.map((provider) => (
          <TouchableOpacity
            key={provider.id}
            style={[
              styles.option,
              selectedProvider === provider.id && styles.selectedOption,
            ]}
            onPress={() => setSelectedProvider(provider.id)}
          >
            <Icon
              name={provider.icon}
              size={24}
              color={selectedProvider === provider.id ? '#2196F3' : '#666'}
            />
            <Text
              style={[
                styles.optionText,
                selectedProvider === provider.id && styles.selectedOptionText,
              ]}
            >
              {provider.name}
            </Text>
            {selectedProvider === provider.id && (
              <Icon name="check-circle" size={24} color="#2196F3" />
            )}
          </TouchableOpacity>
        ))}
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Translation Target Language</Text>
        {languages.map((lang) => (
          <TouchableOpacity
            key={lang.id}
            style={[
              styles.option,
              targetLanguage === lang.id && styles.selectedOption,
            ]}
            onPress={() => setTargetLanguage(lang.id)}
          >
            <Icon
              name="translate"
              size={24}
              color={targetLanguage === lang.id ? '#2196F3' : '#666'}
            />
            <Text
              style={[
                styles.optionText,
                targetLanguage === lang.id && styles.selectedOptionText,
              ]}
            >
              {lang.name}
            </Text>
            {targetLanguage === lang.id && (
              <Icon name="check-circle" size={24} color="#2196F3" />
            )}
          </TouchableOpacity>
        ))}
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>API Configuration</Text>
        <View style={styles.infoBox}>
          <Icon name="information" size={20} color="#2196F3" />
          <Text style={styles.infoText}>
            Configure your API keys in the .env file to use cloud providers.
          </Text>
        </View>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>About</Text>
        <View style={styles.aboutBox}>
          <Text style={styles.aboutText}>Marathi Voice Transcriber</Text>
          <Text style={styles.versionText}>Version 1.0.0</Text>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  section: {
    backgroundColor: '#fff',
    marginBottom: 15,
    paddingVertical: 15,
  },
  sectionTitle: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#1976d2',
    paddingHorizontal: 15,
    marginBottom: 10,
  },
  option: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 15,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  selectedOption: {
    backgroundColor: '#f0f8ff',
  },
  optionText: {
    flex: 1,
    fontSize: 14,
    color: '#333',
    marginLeft: 15,
  },
  selectedOptionText: {
    color: '#2196F3',
    fontWeight: '600',
  },
  infoBox: {
    flexDirection: 'row',
    marginHorizontal: 15,
    backgroundColor: '#f0f8ff',
    padding: 12,
    borderRadius: 8,
  },
  infoText: {
    fontSize: 12,
    color: '#0d47a1',
    marginLeft: 10,
  },
  aboutBox: {
    paddingHorizontal: 15,
    alignItems: 'center',
  },
  aboutText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
  },
  versionText: {
    fontSize: 12,
    color: '#999',
    marginTop: 5,
  },
});
