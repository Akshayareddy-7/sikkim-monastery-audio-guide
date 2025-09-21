import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ScrollView } from 'react-native';
import * as Speech from 'expo-speech';

// Simple monastery data
const monasteryData = [
  {
    id: '1',
    name: 'Rumtek Monastery',
    description: 'The largest and most significant monastery in Sikkim, also known as Dharma Chakra Centre. Built in the 1960s, it is the seat of the Karmapa lineage.',
    district: 'East Sikkim',
    established: '1966',
    sect: 'Kagyu',
    highlights: ['Seat of the 16th Karmapa', 'Golden Stupa containing relics', 'Traditional Tibetan architecture', 'Beautiful murals and thangkas']
  },
  {
    id: '2',
    name: 'Pemayangtse Monastery',
    description: 'One of the oldest and most important monasteries in Sikkim, meaning Perfect Sublime Lotus. Built in 1705 near Pelling.',
    district: 'West Sikkim',
    established: '1705',
    sect: 'Nyingma',
    highlights: ['Premier monastery of Sikkim', 'Rare collection of religious art', 'Panoramic view of Kanchenjunga', 'Seven-story wooden sculpture']
  },
  {
    id: '3',
    name: 'Enchey Monastery',
    description: 'Built in 1840, this monastery is famous for its annual Chaam dance during the Enchey Festival. Located on a hilltop in Gangtok.',
    district: 'East Sikkim',
    established: '1840',
    sect: 'Nyingma',
    highlights: ['Famous for Chaam dance', 'Beautiful location in Gangtok', 'Traditional Buddhist architecture', 'Annual religious festivals']
  },
  {
    id: '4',
    name: 'Tashiding Monastery',
    description: 'Considered the holiest monastery in Sikkim, built in 1716 on the site consecrated by Guru Rinpoche. Located between Ratong and Rangeet rivers.',
    district: 'West Sikkim',
    established: '1716',
    sect: 'Nyingma',
    highlights: ['Holiest monastery in Sikkim', 'Thongwa Rangdol chorten', 'Sacred location by Guru Rinpoche', 'Beautiful hilltop setting']
  },
  {
    id: '5',
    name: 'Dubdi Monastery',
    description: 'Established in 1701, one of the oldest monasteries in Sikkim belonging to the Nyingma sect. Perched at 6,900 meters altitude.',
    district: 'West Sikkim',
    established: '1701',
    sect: 'Nyingma',
    highlights: ['One of the oldest monasteries', 'Statues of three lamas', 'Dense alpine forest setting', 'Two-story stone architecture']
  }
];

export default function App() {
  const [currentMonastery, setCurrentMonastery] = React.useState(monasteryData[0]);
  const [isSpeaking, setIsSpeaking] = React.useState(false);
  const [speechRate, setSpeechRate] = React.useState(0.8);

  const generateAudioGuide = (monastery) => {
    return `Welcome to ${monastery.name}, located in ${monastery.district}, Sikkim. 
    
    ${monastery.description}
    
    This monastery was established in ${monastery.established} and belongs to the ${monastery.sect} sect of Buddhism.
    
    Key highlights include: ${monastery.highlights.join(', ')}.
    
    Take your time to explore this sacred space and experience the peaceful Buddhist atmosphere.`;
  };

  const startAudioGuide = async () => {
    try {
      if (isSpeaking) {
        Speech.stop();
        setIsSpeaking(false);
        return;
      }

      const audioScript = generateAudioGuide(currentMonastery);
      
      Speech.speak(audioScript, {
        rate: speechRate,
        onStart: () => setIsSpeaking(true),
        onDone: () => setIsSpeaking(false),
        onStopped: () => setIsSpeaking(false),
        onError: () => {
          setIsSpeaking(false);
          alert('Unable to play audio guide.');
        }
      });
      
    } catch (error) {
      alert('Unable to start audio guide.');
      setIsSpeaking(false);
    }
  };

  const stopAudio = () => {
    Speech.stop();
    setIsSpeaking(false);
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>🏔️ Sikkim Monastery Audio Guide</Text>
        <Text style={styles.subtitle}>AI-Generated Audio Tours</Text>
      </View>

      {/* Monastery Selection */}
      <View style={styles.monasterySelector}>
        <Text style={styles.sectionTitle}>Select Monastery:</Text>
        {monasteryData.map((monastery) => (
          <TouchableOpacity
            key={monastery.id}
            style={[
              styles.monasteryButton,
              currentMonastery.id === monastery.id && styles.selectedMonastery
            ]}
            onPress={() => {
              Speech.stop();
              setCurrentMonastery(monastery);
              setIsSpeaking(false);
            }}
          >
            <Text style={styles.monasteryButtonText}>{monastery.name}</Text>
            <Text style={styles.monasteryDetails}>
              {monastery.district} • Est. {monastery.established}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Audio Controls */}
      <View style={styles.audioControls}>
        <Text style={styles.sectionTitle}>🎵 Audio Guide</Text>
        
        {/* Speed Control */}
        <View style={styles.speedControl}>
          <Text style={styles.speedLabel}>Speech Speed: {speechRate.toFixed(1)}x</Text>
          <View style={styles.speedButtons}>
            <TouchableOpacity 
              style={styles.speedButton}
              onPress={() => setSpeechRate(Math.max(0.1, speechRate - 0.1))}
            >
              <Text style={styles.speedButtonText}>-</Text>
            </TouchableOpacity>
            <TouchableOpacity 
              style={styles.speedButton}
              onPress={() => setSpeechRate(Math.min(2.0, speechRate + 0.1))}
            >
              <Text style={styles.speedButtonText}>+</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Main Controls */}
        <View style={styles.mainControls}>
          <TouchableOpacity 
            style={[styles.mainButton, styles.playButton]}
            onPress={startAudioGuide}
          >
            <Text style={styles.mainButtonText}>
              {isSpeaking ? '⏸️ Pause' : '▶️ Play Audio Guide'}
            </Text>
          </TouchableOpacity>
          
          <TouchableOpacity 
            style={[styles.mainButton, styles.stopButton]}
            onPress={stopAudio}
          >
            <Text style={styles.mainButtonText}>⏹️ Stop</Text>
          </TouchableOpacity>
        </View>

        {/* Status */}
        {isSpeaking && (
          <View style={styles.statusContainer}>
            <Text style={styles.statusText}>🔊 Playing audio guide for {currentMonastery.name}...</Text>
          </View>
        )}
      </View>

      {/* Preview */}
      <View style={styles.preview}>
        <Text style={styles.sectionTitle}>📖 What You'll Hear:</Text>
        <Text style={styles.previewText}>
          {generateAudioGuide(currentMonastery).substring(0, 200)}...
        </Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFF8DC',
    padding: 20,
  },
  header: {
    alignItems: 'center',
    marginBottom: 30,
    paddingTop: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#8B4513',
    marginBottom: 5,
  },
  subtitle: {
    fontSize: 16,
    color: '#666',
  },
  monasterySelector: {
    marginBottom: 30,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#8B4513',
    marginBottom: 15,
  },
  monasteryButton: {
    backgroundColor: '#FFFFFF',
    padding: 15,
    borderRadius: 10,
    marginBottom: 10,
    borderWidth: 2,
    borderColor: '#E8E8E8',
  },
  selectedMonastery: {
    borderColor: '#8B4513',
    backgroundColor: '#F5F5DC',
  },
  monasteryButtonText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#8B4513',
  },
  monasteryDetails: {
    fontSize: 14,
    color: '#666',
    marginTop: 5,
  },
  audioControls: {
    backgroundColor: '#FFFFFF',
    padding: 20,
    borderRadius: 15,
    marginBottom: 30,
  },
  speedControl: {
    alignItems: 'center',
    marginBottom: 20,
  },
  speedLabel: {
    fontSize: 14,
    color: '#666',
    marginBottom: 10,
  },
  speedButtons: {
    flexDirection: 'row',
  },
  speedButton: {
    backgroundColor: '#8B4513',
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    marginHorizontal: 10,
  },
  speedButtonText: {
    color: '#FFFFFF',
    fontSize: 20,
    fontWeight: 'bold',
  },
  mainControls: {
    alignItems: 'center',
  },
  mainButton: {
    paddingVertical: 15,
    paddingHorizontal: 30,
    borderRadius: 10,
    marginBottom: 10,
    minWidth: 200,
    alignItems: 'center',
  },
  playButton: {
    backgroundColor: '#8B4513',
  },
  stopButton: {
    backgroundColor: '#666',
  },
  mainButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
  statusContainer: {
    backgroundColor: '#F0F8FF',
    padding: 15,
    borderRadius: 10,
    marginTop: 15,
    alignItems: 'center',
  },
  statusText: {
    color: '#D4AF37',
    fontSize: 14,
    fontWeight: '600',
  },
  preview: {
    backgroundColor: '#FFFFFF',
    padding: 20,
    borderRadius: 15,
    marginBottom: 30,
  },
  previewText: {
    fontSize: 13,
    color: '#666',
    lineHeight: 18,
  },
});
