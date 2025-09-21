import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  ImageBackground,
  TouchableOpacity,
  Dimensions,
} from 'react-native';
import { Card, Button, Chip, Surface } from 'react-native-paper';
import { Ionicons } from '@expo/vector-icons';
import * as Location from 'expo-location';
import { colors } from '../utils/theme';
import monasteryData from '../data/monasteries.json';

const { width } = Dimensions.get('window');

export default function HomeScreen({ navigation }) {
  const [location, setLocation] = useState(null);
  const [nearbyMonasteries, setNearbyMonasteries] = useState([]);
  const [featuredMonastery, setFeaturedMonastery] = useState(null);

  useEffect(() => {
    getLocationPermission();
    setFeaturedMonastery(monasteryData[0]); // Rumtek as featured
  }, []);

  const getLocationPermission = async () => {
    try {
      let { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== 'granted') {
        console.log('Location permission denied');
        return;
      }

      let location = await Location.getCurrentPositionAsync({});
      setLocation(location);
      findNearbyMonasteries(location);
    } catch (error) {
      console.log('Error getting location:', error);
    }
  };

  const findNearbyMonasteries = (userLocation) => {
    // For demo, show first 3 monasteries as "nearby"
    setNearbyMonasteries(monasteryData.slice(0, 3));
  };

  const calculateDistance = (lat1, lon1, lat2, lon2) => {
    const R = 6371; // Earth radius in km
    const dLat = (lat2 - lat1) * Math.PI / 180;
    const dLon = (lon2 - lon1) * Math.PI / 180;
    const a = Math.sin(dLat/2) * Math.sin(dLat/2) +
              Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) *
              Math.sin(dLon/2) * Math.sin(dLon/2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
    return R * c;
  };

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* Hero Section */}
      <ImageBackground
        source={{ uri: 'https://images.unsplash.com/photo-1544735716-392fe2489ffa?w=800' }}
        style={styles.heroSection}
        imageStyle={styles.heroImage}
      >
        <View style={styles.heroOverlay}>
          <Text style={styles.heroTitle}>Discover Sikkim's Sacred Monasteries</Text>
          <Text style={styles.heroSubtitle}>
            Immersive audio guides for spiritual exploration
          </Text>
          <Button
            mode="contained"
            style={styles.heroButton}
            onPress={() => navigation.navigate('Map')}
            icon="map-marker"
          >
            Start Exploring
          </Button>
        </View>
      </ImageBackground>

      {/* Quick Stats */}
      <Surface style={styles.statsContainer}>
        <View style={styles.statItem}>
          <Ionicons name="library" size={24} color={colors.primary} />
          <Text style={styles.statNumber}>200+</Text>
          <Text style={styles.statLabel}>Monasteries</Text>
        </View>
        <View style={styles.statItem}>
          <Ionicons name="headset" size={24} color={colors.primary} />
          <Text style={styles.statNumber}>50+</Text>
          <Text style={styles.statLabel}>Audio Guides</Text>
        </View>
        <View style={styles.statItem}>
          <Ionicons name="language" size={24} color={colors.primary} />
          <Text style={styles.statNumber}>5</Text>
          <Text style={styles.statLabel}>Languages</Text>
        </View>
      </Surface>

      {/* Featured Monastery */}
      {featuredMonastery && (
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Featured Monastery</Text>
          <Card style={styles.featuredCard}>
            <Card.Cover
              source={{ uri: 'https://images.unsplash.com/photo-1591123720085-594b7b7a1a6b?w=800' }}
              style={styles.featuredImage}
            />
            <Card.Content style={styles.featuredContent}>
              <Text style={styles.featuredName}>{featuredMonastery.name}</Text>
              <View style={styles.featuredInfo}>
                <Chip icon="calendar" style={styles.chip}>
                  Est. {featuredMonastery.established}
                </Chip>
                <Chip icon="map-marker" style={styles.chip}>
                  {featuredMonastery.district}
                </Chip>
              </View>
              <Text style={styles.featuredDescription}>
                {featuredMonastery.description}
              </Text>
              <Button
                mode="contained"
                style={styles.featuredButton}
                onPress={() => navigation.navigate('Audio', { monastery: featuredMonastery })}
                icon="headset"
              >
                Start Audio Tour
              </Button>
            </Card.Content>
          </Card>
        </View>
      )}

      {/* Nearby Monasteries */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Nearby Monasteries</Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          {nearbyMonasteries.map((monastery) => (
            <TouchableOpacity
              key={monastery.id}
              style={styles.nearbyCard}
              onPress={() => navigation.navigate('Audio', { monastery })}
            >
              <ImageBackground
                source={{ uri: 'https://images.unsplash.com/photo-1518709268805-4e9042af2176?w=400' }}
                style={styles.nearbyImage}
                imageStyle={styles.nearbyImageStyle}
              >
                <View style={styles.nearbyOverlay}>
                  <Text style={styles.nearbyName}>{monastery.name}</Text>
                  <View style={styles.nearbyInfo}>
                    <Ionicons name="location" size={16} color="#FFFFFF" />
                    <Text style={styles.nearbyDistance}>2.5 km</Text>
                  </View>
                </View>
              </ImageBackground>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      {/* Quick Actions */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Quick Actions</Text>
        <View style={styles.quickActions}>
          <TouchableOpacity
            style={styles.actionCard}
            onPress={() => navigation.navigate('Monasteries')}
          >
            <Ionicons name="list" size={32} color={colors.primary} />
            <Text style={styles.actionTitle}>Browse All</Text>
            <Text style={styles.actionSubtitle}>View complete list</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.actionCard}
            onPress={() => navigation.navigate('Map')}
          >
            <Ionicons name="navigate" size={32} color={colors.primary} />
            <Text style={styles.actionTitle}>Navigation</Text>
            <Text style={styles.actionSubtitle}>Get directions</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.actionCard}
            onPress={() => navigation.navigate('Audio')}
          >
            <Ionicons name="download" size={32} color={colors.primary} />
            <Text style={styles.actionTitle}>Offline Mode</Text>
            <Text style={styles.actionSubtitle}>Download guides</Text>
          </TouchableOpacity>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  heroSection: {
    height: 300,
    justifyContent: 'center',
    alignItems: 'center',
  },
  heroImage: {
    opacity: 0.8,
  },
  heroOverlay: {
    backgroundColor: 'rgba(0,0,0,0.5)',
    padding: 20,
    borderRadius: 10,
    alignItems: 'center',
    margin: 20,
  },
  heroTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#FFFFFF',
    textAlign: 'center',
    marginBottom: 8,
  },
  heroSubtitle: {
    fontSize: 16,
    color: '#FFFFFF',
    textAlign: 'center',
    marginBottom: 20,
    opacity: 0.9,
  },
  heroButton: {
    backgroundColor: colors.secondary,
  },
  statsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    padding: 20,
    margin: 15,
    borderRadius: 15,
    elevation: 2,
  },
  statItem: {
    alignItems: 'center',
  },
  statNumber: {
    fontSize: 24,
    fontWeight: 'bold',
    color: colors.primary,
    marginTop: 8,
  },
  statLabel: {
    fontSize: 12,
    color: colors.lightText,
    marginTop: 4,
  },
  section: {
    paddingHorizontal: 15,
    paddingVertical: 10,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: colors.text,
    marginBottom: 15,
  },
  featuredCard: {
    borderRadius: 15,
    overflow: 'hidden',
    elevation: 4,
  },
  featuredImage: {
    height: 200,
  },
  featuredContent: {
    padding: 20,
  },
  featuredName: {
    fontSize: 22,
    fontWeight: 'bold',
    color: colors.text,
    marginBottom: 10,
  },
  featuredInfo: {
    flexDirection: 'row',
    marginBottom: 15,
  },
  chip: {
    marginRight: 10,
    backgroundColor: colors.background,
  },
  featuredDescription: {
    fontSize: 14,
    color: colors.lightText,
    lineHeight: 20,
    marginBottom: 20,
  },
  featuredButton: {
    backgroundColor: colors.primary,
  },
  nearbyCard: {
    width: 200,
    height: 150,
    marginRight: 15,
    borderRadius: 15,
    overflow: 'hidden',
  },
  nearbyImage: {
    flex: 1,
    justifyContent: 'flex-end',
  },
  nearbyImageStyle: {
    borderRadius: 15,
  },
  nearbyOverlay: {
    backgroundColor: 'rgba(0,0,0,0.6)',
    padding: 15,
  },
  nearbyName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginBottom: 5,
  },
  nearbyInfo: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  nearbyDistance: {
    fontSize: 12,
    color: '#FFFFFF',
    marginLeft: 4,
  },
  quickActions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  actionCard: {
    flex: 1,
    backgroundColor: colors.surface,
    padding: 20,
    borderRadius: 15,
    alignItems: 'center',
    marginHorizontal: 5,
    elevation: 2,
  },
  actionTitle: {
    fontSize: 14,
    fontWeight: 'bold',
    color: colors.text,
    marginTop: 10,
  },
  actionSubtitle: {
    fontSize: 12,
    color: colors.lightText,
    textAlign: 'center',
    marginTop: 5,
  },
});
