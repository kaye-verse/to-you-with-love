import React from 'react';
import { Dimensions, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

const { width } = Dimensions.get('window');

const markers = [
  {
    key: 'start',
    title: 'Baranga Hall',
    coordinate: { x: 40, y: 60 },
    color: '#4CD964',
    icon: '🏢',
  },
  {
    key: 'missed',
    title: 'Missed Pickup',
    coordinate: { x: 120, y: 120 },
    color: '#FF3B30',
    icon: '❗',
  },
  {
    key: 'zone1',
    title: 'Zone 3',
    coordinate: { x: 200, y: 80 },
    color: '#FFD600',
    icon: '📍',
  },
  {
    key: 'zone2',
    title: 'Zone 3',
    coordinate: { x: 250, y: 160 },
    color: '#FFD600',
    icon: '📍',
  },
  {
    key: 'user',
    title: 'Your Location',
    coordinate: { x: 70, y: 150 },
    color: '#2196F3',
    icon: '🧑',
  },
];

export default function MapScreen() {
  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.routeTitle}>Route 1 – Barangay San Isidro</Text>
        <TouchableOpacity>
          <Text style={styles.allRoutes}>All Routes</Text>
        </TouchableOpacity>
      </View>
      {/* Fake Map Area */}
      <View style={styles.fakeMap}>
        {/* Draw fake route line */}
        <View style={styles.fakeRouteLine} />
        {/* Markers */}
        {markers.map(marker => (
          <View
            key={marker.key}
            style={[
              styles.fakeMarker,
              {
                left: marker.coordinate.x,
                top: marker.coordinate.y,
                backgroundColor: marker.color,
              },
            ]}
          >
            <Text style={styles.fakeMarkerIcon}>{marker.icon}</Text>
            <Text style={styles.fakeMarkerLabel}>{marker.title}</Text>
          </View>
        ))}
      </View>
      {/* Bottom Card */}
      <View style={styles.bottomCard}>
        <Text style={styles.timeText}>7:00 AM — Public Market</Text>
        <Text style={styles.barangayText}>Barangay 3</Text>
        <View style={styles.badgeRow}>
          <View style={styles.badge}>
            <Text style={styles.badgeText}>Biodegradable</Text>
          </View>
        </View>
        <View style={styles.buttonRow}>
          <TouchableOpacity style={styles.collectButton}>
            <Text style={styles.collectButtonText}>Mark as Collected</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.issueButton}>
            <Text style={styles.issueButtonText}>Report Issue</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f9fa',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingTop: 50,
    paddingBottom: 10,
    backgroundColor: '#fff',
    zIndex: 2,
  },
  routeTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#222',
  },
  allRoutes: {
    fontSize: 15,
    color: '#007AFF',
    fontWeight: '500',
  },
  fakeMap: {
    width: '100%',
    height: 300,
    backgroundColor: '#f4f4f4',
    borderRadius: 18,
    marginHorizontal: 0,
    marginTop: 10,
    marginBottom: 0,
    overflow: 'hidden',
    position: 'relative',
  },
  fakeRouteLine: {
    position: 'absolute',
    left: 45,
    top: 70,
    width: 220,
    height: 4,
    backgroundColor: '#007AFF',
    borderRadius: 2,
    transform: [{ rotate: '20deg' }],
    opacity: 0.5,
  },
  fakeMarker: {
    position: 'absolute',
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: '#fff',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 4,
    padding: 0,
  },
  fakeMarkerIcon: {
    fontSize: 20,
    marginBottom: 0,
  },
  fakeMarkerLabel: {
    fontSize: 10,
    color: '#333',
    marginTop: 0,
    textAlign: 'center',
  },
  bottomCard: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    width: width,
    backgroundColor: '#fff',
    borderTopLeftRadius: 18,
    borderTopRightRadius: 18,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 8,
  },
  timeText: {
    fontSize: 18,
    fontWeight: '600',
    color: '#222',
    marginBottom: 2,
  },
  barangayText: {
    fontSize: 15,
    color: '#666',
    marginBottom: 8,
  },
  badgeRow: {
    flexDirection: 'row',
    marginBottom: 16,
  },
  badge: {
    backgroundColor: '#e6f9e6',
    borderRadius: 12,
    paddingHorizontal: 10,
    paddingVertical: 4,
    marginRight: 8,
  },
  badgeText: {
    color: '#34C759',
    fontWeight: '500',
    fontSize: 13,
  },
  buttonRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 8,
  },
  collectButton: {
    backgroundColor: '#34C759',
    borderRadius: 8,
    paddingVertical: 12,
    paddingHorizontal: 18,
    flex: 1,
    marginRight: 10,
    alignItems: 'center',
  },
  collectButtonText: {
    color: '#fff',
    fontWeight: '600',
    fontSize: 16,
  },
  issueButton: {
    backgroundColor: '#f2f2f2',
    borderRadius: 8,
    paddingVertical: 12,
    paddingHorizontal: 18,
    flex: 1,
    alignItems: 'center',
  },
  issueButtonText: {
    color: '#222',
    fontWeight: '600',
    fontSize: 16,
  },
});
