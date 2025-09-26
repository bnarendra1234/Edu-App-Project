import React from 'react';
import { View, ScrollView, StyleSheet, ImageBackground, Dimensions } from 'react-native';
import { Card, Title, Paragraph, Button, useTheme, Surface, Avatar, ProgressBar } from 'react-native-paper';
import { MaterialCommunityIcons } from '@expo/vector-icons';

const HomeScreen = () => {
  const theme = useTheme();
  const windowWidth = Dimensions.get('window').width;

  const achievements = [
    { icon: 'trophy', title: 'Quick Learner', description: '5 courses completed' },
    { icon: 'star', title: 'Top Performer', description: '95% average score' },
    { icon: 'fire', title: '7 Day Streak', description: 'Keep it up!' },
  ];

  const recommendedCourses = [
    {
      title: 'Java Fundamentals',
      progress: 0.45,
      image: 'https://picsum.photos/700',
    },
    {
      title: 'SQL Mastery',
      progress: 0.3,
      image: 'https://picsum.photos/701',
    },
    {
      title: 'Unix Basics',
      progress: 0.6,
      image: 'https://picsum.photos/702',
    },
  ];

  return (
    <ScrollView style={styles.container}>
      {/* Welcome Header */}
      <View style={styles.header}>
        <Avatar.Image
          size={80}
          source={{ uri: 'https://picsum.photos/200' }}
          style={styles.avatar}
        />
        <Title style={styles.headerTitle}>Welcome back, John!</Title>
        <Paragraph style={styles.headerSubtitle}>Ready to continue learning?</Paragraph>
      </View>

      {/* Learning Progress */}
      <Surface style={styles.progressSection}>
        <Title style={styles.sectionTitle}>Your Learning Progress</Title>
        <View style={styles.statsContainer}>
          <View style={styles.statItem}>
            <MaterialCommunityIcons name="book-open-variant" size={24} color={theme.colors.primary} />
            <Title style={styles.statNumber}>5</Title>
            <Paragraph>Courses</Paragraph>
          </View>
          <View style={styles.statItem}>
            <MaterialCommunityIcons name="clock-outline" size={24} color={theme.colors.primary} />
            <Title style={styles.statNumber}>12h</Title>
            <Paragraph>Learning</Paragraph>
          </View>
          <View style={styles.statItem}>
            <MaterialCommunityIcons name="certificate" size={24} color={theme.colors.primary} />
            <Title style={styles.statNumber}>3</Title>
            <Paragraph>Certificates</Paragraph>
          </View>
        </View>
      </Surface>

      {/* Continue Learning */}
      <Card style={styles.card}>
        <Card.Content>
          <Title>Continue Learning</Title>
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            {recommendedCourses.map((course, index) => (
              <Surface key={index} style={styles.courseCard}>
                <ImageBackground
                  source={{ uri: course.image }}
                  style={styles.courseImage}
                  imageStyle={{ borderRadius: 8 }}
                >
                  <View style={styles.courseOverlay}>
                    <Title style={styles.courseTitle}>{course.title}</Title>
                    <ProgressBar
                      progress={course.progress}
                      color={theme.colors.primary}
                      style={styles.courseProgress}
                    />
                    <Paragraph style={styles.courseProgressText}>
                      {Math.round(course.progress * 100)}% Complete
                    </Paragraph>
                  </View>
                </ImageBackground>
              </Surface>
            ))}
          </ScrollView>
        </Card.Content>
      </Card>

      {/* Achievements */}
      <Card style={styles.card}>
        <Card.Content>
          <Title>Recent Achievements</Title>
          <View style={styles.achievementsContainer}>
            {achievements.map((achievement, index) => (
              <Surface key={index} style={styles.achievementCard}>
                <MaterialCommunityIcons
                  name={achievement.icon}
                  size={32}
                  color={theme.colors.primary}
                />
                <Title style={styles.achievementTitle}>{achievement.title}</Title>
                <Paragraph>{achievement.description}</Paragraph>
              </Surface>
            ))}
          </View>
        </Card.Content>
      </Card>

      {/* Quick Actions */}
      <Card style={styles.card}>
        <Card.Content>
          <Title>Quick Actions</Title>
          <View style={styles.actionButtons}>
            <Button
              mode="contained"
              icon="book-open-variant"
              style={[styles.actionButton, { backgroundColor: '#4c669f' }]}
              onPress={() => console.log('Browse Courses')}
            >
              Browse Courses
            </Button>
            <Button
              mode="contained"
              icon="certificate"
              style={[styles.actionButton, { backgroundColor: '#192f6a' }]}
              onPress={() => console.log('View Certificates')}
            >
              Certificates
            </Button>
          </View>
        </Card.Content>
      </Card>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f0f2f5',
  },
  header: {
    backgroundColor: '#4c669f',
    padding: 20,
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
    alignItems: 'center',
    paddingVertical: 20,
  },
  headerTitle: {
    color: 'white',
    fontSize: 24,
    marginTop: 10,
  },
  headerSubtitle: {
    color: 'white',
    opacity: 0.8,
  },
  avatar: {
    borderWidth: 3,
    borderColor: 'white',
  },
  progressSection: {
    margin: 16,
    padding: 16,
    borderRadius: 12,
    elevation: 4,
    backgroundColor: 'white',
  },
  sectionTitle: {
    fontSize: 20,
    marginBottom: 16,
  },
  statsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginTop: 10,
  },
  statItem: {
    alignItems: 'center',
  },
  statNumber: {
    fontSize: 20,
    marginVertical: 5,
  },
  card: {
    margin: 16,
    borderRadius: 12,
    elevation: 4,
  },
  courseCard: {
    width: 280,
    height: 180,
    marginRight: 16,
    borderRadius: 8,
    overflow: 'hidden',
  },
  courseImage: {
    width: '100%',
    height: '100%',
  },
  courseOverlay: {
    flex: 1,
    justifyContent: 'flex-end',
    padding: 16,
    backgroundColor: 'rgba(0,0,0,0.5)',
  },
  courseTitle: {
    color: 'white',
    fontSize: 18,
  },
  courseProgress: {
    height: 4,
    borderRadius: 2,
    marginVertical: 8,
  },
  courseProgressText: {
    color: 'white',
    fontSize: 12,
  },
  achievementsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginTop: 10,
  },
  achievementCard: {
    width: '48%',
    padding: 16,
    marginVertical: 8,
    borderRadius: 8,
    alignItems: 'center',
    elevation: 2,
    backgroundColor: 'white',
  },
  achievementTitle: {
    fontSize: 16,
    marginVertical: 8,
    textAlign: 'center',
  },
  actionButtons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 10,
  },
  actionButton: {
    flex: 1,
    marginHorizontal: 5,
  },
});

export default HomeScreen; 