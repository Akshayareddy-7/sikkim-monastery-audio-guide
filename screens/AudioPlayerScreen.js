import React, { useState, useEffect } from 'react';
import {
  View,
  StyleSheet,
  ScrollView,
  Alert,
  ImageBackground,
  TouchableOpacity,
} from 'react-native';
import {
  Text,
  Card,
  Button,
  Surface,
  Chip,
  IconButton,
} from 'react-native-paper';
import * as Speech from 'expo-speech';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '../utils/theme';
import monasteryData from '../data/monasteries.json';

export default function AudioPlayerScreen({ route, navigation }) {
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [currentMonastery, setCurrentMonastery] = useState(null);
  const [nearbyMonasteries, setNearbyMonasteries] = useState([]);
  const [speechRate, setSpeechRate] = useState(0.8);

  useEffect(() => {
    const monastery = route?.params?.monastery || monasteryData[0];
    setCurrentMonastery(monastery);
    findNearbyMonasteries();
    
    return () => {
      Speech.stop();
    };
  }, [route?.params?.monastery]);

  const findNearbyMonasteries = () => {
    const shuffled = [...monasteryData].sort(() => 0.5 - Math.random());
    setNearbyMonasteries(shuffled.slice(0, 3));
  };

  const generateAudioGuide = (monastery) => {
    return `Welcome to ${monastery.name}, located in ${monastery.district}, Sikkim. 
    
    ${monastery.description}
    
    This monastery was established in ${monastery.established} and belongs to the ${monastery.sect} sect of Buddhism.
    
    Key highlights include: ${monastery.highlights.join(', ')}.
    
    The monastery is open from ${monastery.visitingHours}. 
    
    Take time to explore this sacred space and enjoy the peaceful atmosphere.`;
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
          Alert.alert('Audio Error', 'Unable to play audio guide.');
        }
      });
      
    } catch (error) {
      Alert.alert('Error', 'Unable to start audio guide.');
      setIsSpeaking(false);
    }
  };

  const stopAudioGuide = () => {
    Speech.stop();
    setIsSpeaking(false);
  };

  const switchMonastery = (monastery) => {
    Speech.stop();
    setCurrentMonastery(monastery);
    setIsSpeaking(false);
  };

  if (!currentMonastery) {
    return (
      <View style={styles.loadingContainer}>
        <Text>Loading monastery information...</Text>
      </View>
    );
  }

  return (
    <ScrollView style={styles.container}>
      {/* Header */}
      <ImageBackground
        source={{ uri: 'https://images.unsplash.com/photo-1591123720085-594b7b7a1a6b?w=800' }}
        style={styles.headerImage}
      >
        <View style={styles.headerOverlay}>
          <Text style={styles.monasteryTitle}>{currentMonastery.name}</Text>
          <View style={styles.monasteryMeta}>
            <Chip icon="calendar" style={styles.headerChip}>
              Est. {currentMonastery.established}
            </Chip>
            <Chip icon="map-marker" style={styles.headerChip}>
              {currentMonastery.district}
            </Chip>
          </View>
        </View>
      </ImageBackground>

      {/* Audio Player */}
      <Surface style={styles.playerContainer}>
        <Text style={styles.playerTitle}>🎵 AI Audio Guide</Text>
        
        {/* Speed Control */}
        <View style={styles.controlsContainer}>
          <Text style={styles.controlLabel}>Speed: {speechRate.toFixed(1)}x</Text>
          <View style={styles.speedButtons}>
            <IconButton
              icon="minus"
              size={20}
              onPress={() => setSpeechRate(Math.max(0.1, speechRate - 0.1))}
            />
            <IconButton
              icon="plus" 
              size={20}
              onPress={() => setSpeechRate(Math.min(2.0, speechRate + 0.1))}
            />
          </View>
        </View>

        {/* Play Controls */}
        <View style={styles.mainControlsContainer}>
          <IconButton
            icon={isSpeaking ? "pause" : "play"}
            size={60}
            iconColor="#FFFFFF"
            style={styles.playButton}
            onPress={startAudioGuide}
          />
          <IconButton
            icon="stop"
            size={40}
            iconColor="#8B4513"
            onPress={stopAudioGuide}
          />
        </View>

        {/* Status */}
        {isSpeaking && (
          <View style={styles.statusContainer}>
            <Ionicons name="volume-high" size={20} color="#D4AF37" />
            <Text style={styles.statusText}>🔊 Playing audio guide...</Text>
          </View>
        )}

        <Text style={styles.audioDescription}>
          AI-generated audio guide for {currentMonastery.name}
        </Text>
      </Surface>

      {/* Preview */}
      <Card style={styles.previewCard}>
        <Card.Content>
          <Text style={styles.sectionTitle}>📖 Audio Preview</Text>
          <Text style={styles.previewText}>
            {generateAudioGuide(currentMonastery).substring(0, 200)}...
          </Text>
          <Button 
            mode="text" 
            onPress={() => Alert.alert('Full Script', generateAudioGuide(currentMonastery))}
          >
            View Full Script
          </Button>
        </Card.Content>
      </Card>

      {/* Nearby Monasteries */}
      <Card style={styles.nearbyCard}>
        <Card.Content>
          <Text style={styles.sectionTitle}>🏔️ Other Audio Guides</Text>
          {nearbyMonasteries.map((monastery) => (
            <TouchableOpacity
              key={monastery.id}
              style={styles.nearbyItem}
              onPress={() => switchMonastery(monastery)}
            >
              <View style={styles.nearbyInfo}>
                <Text style={styles.nearbyName}>{monastery.name}</Text>
                <Text style={styles.nearbyDistance}>
                  {monastery.district} • {monastery.sect}
                </Text>
              </View>
              <IconButton icon="headset" size={20} />
            </TouchableOpacity>
          ))}
        </Card.Content>
      </Card>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFF8DC',
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  headerImage: {
    height: 250,
    justifyContent: 'flex-end',
  },
  headerOverlay: {
    backgroundColor: 'rgba(0,0,0,0.6)',
    padding: 20,
  },
  monasteryTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginBottom: 10,
  },
  monasteryMeta: {
    flexDirection: 'row',
  },
  headerChip: {
    marginRight: 10,
    backgroundColor: 'rgba(255,255,255,0.9)',
  },
  playerContainer: {
    margin: 15,
    padding: 20,
    borderRadius: 15,
    elevation: 4,
  },
  playerTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 20,
    color: '#8B4513',
  },
  controlsContainer: {
    alignItems: 'center',
    marginBottom: 20,
  },
  controlLabel: {
    fontSize: 14,
    marginBottom: 10,
    color: '#666',
  },
  speedButtons: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  mainControlsContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 20,
  },
  playButton: {
    backgroundColor: '#8B4513',
    marginRight: 20,
  },
  statusContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 15,
  },
  statusText: {
    fontSize: 12,
    color: '#D4AF37',
    marginLeft: 8,
    fontWeight: '600',
  },
  audioDescription: {
    fontSize: 14,
    textAlign: 'center',
    lineHeight: 20,
    color: '#666',
  },
  previewCard: {
    margin: 15,
    borderRadius: 15,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 10,
    color: '#8B4513',
  },
  previewText: {
    fontSize: 13,
    lineHeight: 18,
    marginBottom: 10,
    color: '#666',
  },
  nearbyCard: {
    margin: 15,
    borderRadius: 15,
  },
  nearbyItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#E8E8E8',
  },
  nearbyInfo: {
    flex: 1,
  },
  nearbyName: {
    fontSize: 14,
    fontWeight: '600',
  },
  nearbyDistance: {
    fontSize: 12,
    color: '#666',
    marginTop: 2,
  },
});
