import React, { useState, useEffect } from 'react';
import { View, StyleSheet, Dimensions, Alert } from 'react-native';
import { Text, Card, Button, FAB } from 'react-native-paper';
import MapView, { Marker, PROVIDER_GOOGLE } from 'react-native-maps';
import * as Location from 'expo-location';
import { colors } from '../utils/theme';
import monasteryData from '../data/monasteries.json';

const { width, height } = Dimensions.get('window');

export default function MapScreen({ navigation }) {
  const [region, setRegion] = useState({
    latitude: 27.3389,
    longitude: 88.5351,
    latitudeDelta: 0.5,
    longitudeDelta: 0.5,
  });
  const [userLocation, setUserLocation] = useState(null);
  const [selectedMonastery, setSelectedMonastery] = useState(null);

  useEffect(() => {
    getUserLocation();
  }, []);

  const getUserLocation = async () => {
    try {
      let { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== 'granted') {
        Alert.alert('Permission denied', 'Location permission is required to show your position on the map.');
        return;
      }

      let location = await Location.getCurrentPositionAsync({});
      setUserLocation(location.coords);
      setRegion({
        latitude: location.coords.latitude,
        longitude: location.coords.longitude,
        latitudeDelta: 0.5,
        longitudeDelta: 0.5,
      });
    } catch (error) {
      console.log('Error getting location:', error);
    }
  };

  const onMarkerPress = (monastery) => {
    setSelectedMonastery(monastery);
  };

  const navigateToAudio = () => {
    if (selectedMonastery) {
      navigation.navigate('Audio', { monastery: selectedMonastery });
    }
  };

  return (
    <View style={styles.container}>
      <MapView
        style={styles.map}
        provider={PROVIDER_GOOGLE}
        region={region}
        showsUserLocation={true}
        showsMyLocationButton={true}
        loadingEnabled={true}
      >
        {monasteryData.map((monastery) => (
          <Marker
            key={monastery.id}
            coordinate={{
              latitude: monastery.location.latitude,
              longitude: monastery.location.longitude,
            }}
            title={monastery.name}
            description={monastery.district}
            onPress={() => onMarkerPress(monastery)}
            pinColor={colors.primary}
          />
        ))}
      </MapView>

      {selectedMonastery && (
        <Card style={styles.infoCard}>
          <Card.Content>
            <Text style={styles.monasteryName}>{selectedMonastery.name}</Text>
            <Text style={styles.monasteryInfo}>
              {selectedMonastery.district} • Est. {selectedMonastery.established}
            </Text>
            <Text style={styles.monasteryDescription} numberOfLines={2}>
              {selectedMonastery.description}
            </Text>
            <Button
              mode="contained"
              style={styles.audioButton}
              onPress={navigateToAudio}
              icon="headset"
            >
              Start Audio Tour
            </Button>
          </Card.Content>
        </Card>
      )}

      <FAB
        style={styles.fab}
        icon="my-location"
        onPress={getUserLocation}
        color={colors.surface}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  map: {
    width: width,
    height: height,
  },
  infoCard: {
    position: 'absolute',
    bottom: 20,
    left: 20,
    right: 20,
    borderRadius: 15,
    elevation: 8,
  },
  monasteryName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: colors.text,
    marginBottom: 5,
  },
  monasteryInfo: {
    fontSize: 14,
    color: colors.lightText,
    marginBottom: 10,
  },
  monasteryDescription: {
    fontSize: 12,
    color: colors.lightText,
    marginBottom: 15,
    lineHeight: 18,
  },
  audioButton: {
    backgroundColor: colors.primary,
  },
  fab: {
    position: 'absolute',
    margin: 16,
    right: 0,
    top: 100,
    backgroundColor: colors.primary,
  },
});
