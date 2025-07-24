import { AlertCircle, Home, MapPin } from 'lucide-react-native';
import React from 'react';
import { Image, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function LandingScreen() {
  return (
    <View style={styles.container}>
      {/* Fixed Header */}
      <View style={styles.header}>
        <View style={styles.logoContainer}>
          <Text style={styles.logoText}>Gwaste</Text>
          <View style={styles.truckIcon}>
            <Text style={styles.truckEmoji}>🚛</Text>
          </View>
        </View>
        <TouchableOpacity style={styles.profileContainer}>
          <View style={styles.profileCircle}>
            <Image 
              source={{ uri: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=100&h=100&fit=crop&crop=face' }}
              style={styles.profileImage}
            />
            <View style={styles.onlineIndicator} />
          </View>
        </TouchableOpacity>
      </View>

      {/* Scrollable Content */}
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {/* Greeting and Route Info */}
        <View style={styles.greetingSection}>
          <Text style={styles.greeting}>Good Morning Rogelio!</Text>
          <View style={styles.routeInfo}>
            <AlertCircle size={16} color="#FF4444" />
            <Text style={styles.routeText}>Route 1</Text>
          </View>
        </View>

        {/* Quick Actions */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Quick Action</Text>
          <View style={styles.quickActionGrid}>
            <View style={styles.quickActionCard}>
              <Home size={24} color="#8BC500" />
              <Text style={styles.quickActionNumber}>6</Text>
              <Text style={styles.quickActionLabel}>Assigned Routes</Text>
            </View>
            <View style={styles.quickActionCard}>
              <MapPin size={24} color="#8BC500" />
              <Text style={styles.quickActionNumber}>2</Text>
              <Text style={styles.quickActionLabel}>Areas Collected</Text>
            </View>
          </View>
        </View>

        {/* Next Scheduled Stop */}
        <View style={styles.section}>
          <View style={styles.nextStopCard}>
            <View style={styles.nextStopInfo}>
              <Text style={styles.nextStopLabel}>Next Scheduled Stop:</Text>
              <Text style={styles.nextStopLocation}>BARANGAY GAIRAN</Text>
              <Text style={styles.nextStopTime}>10:30 AM</Text>
            </View>
            <View style={styles.timeCircle}>
              <Text style={styles.timeText}>15 MINS</Text>
            </View>
          </View>
        </View>

        {/* Today's Schedule */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Today's Schedule:</Text>
          <View style={styles.scheduleList}>
            <View style={styles.scheduleItem}>
              <Text style={styles.scheduleTime}>10:30 AM</Text>
              <Text style={styles.scheduleLocation}>Barangay Sambag</Text>
            </View>
            <View style={styles.scheduleItem}>
              <Text style={styles.scheduleTime}>11:30 AM</Text>
              <Text style={styles.scheduleLocation}>Santo Rosario</Text>
            </View>
            <View style={styles.scheduleItem}>
              <Text style={styles.scheduleTime}>12:30 PM</Text>
              <Text style={styles.scheduleLocation}>Nailon</Text>
            </View>
            <View style={styles.scheduleItem}>
              <Text style={styles.scheduleTime}>1:30 PM</Text>
              <Text style={styles.scheduleLocation}>Cantecson</Text>
            </View>
            <View style={styles.scheduleItem}>
              <Text style={styles.scheduleTime}>2:30 PM</Text>
              <Text style={styles.scheduleLocation}>Public Market</Text>
            </View>
          </View>
        </View>
      </ScrollView>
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
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 16,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    zIndex: 1000,
    elevation: 5,
  },
  scrollView: {
    flex: 1,
    marginTop: 81, // Height of header (20 + 16 + 45)
  },
  logoContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  logoText: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#8BC500',
  },
  truckIcon: {
    marginLeft: 8,
  },
  truckEmoji: {
    fontSize: 20,
  },
  profileContainer: {
    position: 'relative',
  },
  profileCircle: {
    width: 45,
    height: 45,
    borderRadius: 22.5,
    borderWidth: 2,
    borderColor: '#8BC500',
    overflow: 'hidden',
    backgroundColor: '#f0f0f0',
    justifyContent: 'center',
    alignItems: 'center',
  },
  profileImage: {
    width: '100%',
    height: '100%',
    borderRadius: 20,
  },
  onlineIndicator: {
    position: 'absolute',
    bottom: 2,
    right: 2,
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: '#4CAF50',
    borderWidth: 2,
    borderColor: '#fff',
  },
  greetingSection: {
    paddingHorizontal: 20,
    paddingVertical: 16,
    backgroundColor: '#fff',
  },
  greeting: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 8,
  },
  routeInfo: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  routeText: {
    fontSize: 14,
    color: '#666',
    marginLeft: 4,
  },
  section: {
    paddingHorizontal: 20,
    paddingVertical: 16,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#8BC500',
    marginBottom: 12,
  },
  quickActionGrid: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  quickActionCard: {
    width: '48%',
    backgroundColor: '#E8F5E8',
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
  },
  quickActionNumber: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#8BC500',
    marginTop: 8,
  },
  quickActionLabel: {
    fontSize: 12,
    color: '#666',
    marginTop: 4,
    textAlign: 'center',
  },
  nextStopCard: {
    backgroundColor: '#8BC500',
    borderRadius: 12,
    padding: 16,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  nextStopInfo: {
    flex: 1,
  },
  nextStopLabel: {
    fontSize: 14,
    color: '#fff',
    marginBottom: 4,
  },
  nextStopLocation: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 2,
  },
  nextStopTime: {
    fontSize: 16,
    color: '#fff',
  },
  timeCircle: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: '#fff',
    justifyContent: 'center',
    alignItems: 'center',
  },
  timeText: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#8BC500',
    textAlign: 'center',
  },
  scheduleList: {
    gap: 8,
  },
  scheduleItem: {
    backgroundColor: '#E8F5E8',
    borderRadius: 12,
    padding: 16,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  scheduleTime: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
  },
  scheduleLocation: {
    fontSize: 16,
    color: '#333',
    textAlign: 'left',
    flex: 1,
    marginLeft: 150,
  },
}); 