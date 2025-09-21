import React, { useState } from 'react';
import {
  View,
  FlatList,
  StyleSheet,
  TouchableOpacity,
  Image,
} from 'react-native';
import {
  Text,
  Card,
  Chip,
  Searchbar,
  Surface,
} from 'react-native-paper';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '../utils/theme';
import monasteryData from '../data/monasteries.json';

export default function MonasteryListScreen({ navigation }) {
  const [searchQuery, setSearchQuery] = useState('');
  const [filteredData, setFilteredData] = useState(monasteryData);
  const [selectedSect, setSelectedSect] = useState('All');

  const sects = ['All', 'Nyingma', 'Kagyu', 'Gelug', 'Sakya'];

  const onChangeSearch = (query) => {
    setSearchQuery(query);
    filterData(query, selectedSect);
  };

  const onSectFilter = (sect) => {
    setSelectedSect(sect);
    filterData(searchQuery, sect);
  };

  const filterData = (query, sect) => {
    let filtered = monasteryData;

    if (sect !== 'All') {
      filtered = filtered.filter(monastery => monastery.sect === sect);
    }

    if (query) {
      filtered = filtered.filter(monastery =>
        monastery.name.toLowerCase().includes(query.toLowerCase()) ||
        monastery.district.toLowerCase().includes(query.toLowerCase())
      );
    }

    setFilteredData(filtered);
  };

  const renderMonastery = ({ item }) => (
    <TouchableOpacity
      style={styles.monasteryCard}
      onPress={() => navigation.navigate('Audio', { monastery: item })}
    >
      <Card style={styles.card}>
        <View style={styles.cardContent}>
          <Image
            source={{ uri: 'https://images.unsplash.com/photo-1591123720085-594b7b7a1a6b?w=400' }}
            style={styles.monasteryImage}
          />
          <View style={styles.monasteryInfo}>
            <Text style={styles.monasteryName}>{item.name}</Text>
            <View style={styles.metaInfo}>
              <Chip icon="calendar" style={styles.chip} textStyle={styles.chipText}>
                {item.established}
              </Chip>
              <Chip icon="map-marker" style={styles.chip} textStyle={styles.chipText}>
                {item.district}
              </Chip>
            </View>
            <Text style={styles.sectText}>{item.sect} Sect</Text>
            <Text style={styles.description} numberOfLines={2}>
              {item.description}
            </Text>
            <View style={styles.highlights}>
              {item.highlights.slice(0, 2).map((highlight, index) => (
                <Text key={index} style={styles.highlight}>
                  • {highlight}
                </Text>
              ))}
            </View>
          </View>
          <View style={styles.actionContainer}>
            <Ionicons name="headset" size={24} color={colors.primary} />
            <Text style={styles.actionText}>Audio Tour</Text>
          </View>
        </View>
      </Card>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      {/* Search Bar */}
      <Surface style={styles.searchContainer}>
        <Searchbar
          placeholder="Search monasteries..."
          onChangeText={onChangeSearch}
          value={searchQuery}
          style={styles.searchBar}
          iconColor={colors.primary}
        />
      </Surface>

      {/* Sect Filter */}
      <View style={styles.filterContainer}>
        <FlatList
          horizontal
          data={sects}
          keyExtractor={(item) => item}
          showsHorizontalScrollIndicator={false}
          renderItem={({ item }) => (
            <Chip
              selected={selectedSect === item}
              onPress={() => onSectFilter(item)}
              style={[
                styles.filterChip,
                selectedSect === item && styles.selectedFilterChip
              ]}
              textStyle={[
                styles.filterChipText,
                selectedSect === item && styles.selectedFilterChipText
              ]}
            >
              {item}
            </Chip>
          )}
        />
      </View>

      {/* Monastery List */}
      <FlatList
        data={filteredData}
        keyExtractor={(item) => item.id}
        renderItem={renderMonastery}
        contentContainerStyle={styles.listContainer}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  searchContainer: {
    margin: 15,
    borderRadius: 10,
    elevation: 2,
  },
  searchBar: {
    backgroundColor: colors.surface,
  },
  filterContainer: {
    paddingHorizontal: 15,
    marginBottom: 10,
  },
  filterChip: {
    marginRight: 10,
    backgroundColor: colors.surface,
  },
  selectedFilterChip: {
    backgroundColor: colors.primary,
  },
  filterChipText: {
    color: colors.text,
  },
  selectedFilterChipText: {
    color: colors.surface,
  },
  listContainer: {
    paddingHorizontal: 15,
    paddingBottom: 20,
  },
  monasteryCard: {
    marginBottom: 15,
  },
  card: {
    borderRadius: 15,
    elevation: 3,
  },
  cardContent: {
    flexDirection: 'row',
    padding: 15,
  },
  monasteryImage: {
    width: 80,
    height: 80,
    borderRadius: 10,
  },
  monasteryInfo: {
    flex: 1,
    marginLeft: 15,
  },
  monasteryName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: colors.text,
    marginBottom: 8,
  },
  metaInfo: {
    flexDirection: 'row',
    marginBottom: 5,
  },
  chip: {
    marginRight: 8,
    height: 25,
  },
  chipText: {
    fontSize: 10,
  },
  sectText: {
    fontSize: 12,
    color: colors.secondary,
    fontWeight: '600',
    marginBottom: 5,
  },
  description: {
    fontSize: 12,
    color: colors.lightText,
    lineHeight: 16,
    marginBottom: 8,
  },
  highlights: {
    marginTop: 5,
  },
  highlight: {
    fontSize: 10,
    color: colors.lightText,
    marginBottom: 2,
  },
  actionContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingLeft: 10,
  },
  actionText: {
    fontSize: 10,
    color: colors.primary,
    marginTop: 4,
    fontWeight: '600',
  },
});
