import React from 'react';
import { View, ScrollView, StyleSheet } from 'react-native';
import { Avatar, Card, Title, Paragraph, List, ProgressBar, useTheme } from 'react-native-paper';

const ProfileScreen = () => {
  const theme = useTheme();

  return (
    <ScrollView style={styles.container}>
      {/* Profile Header */}
      <View style={styles.header}>
        <Avatar.Image
          size={100}
          source={{ uri: 'https://picsum.photos/200' }}
          style={styles.avatar}
        />
        <Title>John Doe</Title>
        <Paragraph>Full Stack Developer</Paragraph>
      </View>

      {/* Progress Overview */}
      <Card style={styles.card}>
        <Card.Content>
          <Title>Learning Progress</Title>
          <View style={styles.progressItem}>
            <Paragraph>Web Development</Paragraph>
            <ProgressBar progress={0.7} color={theme.colors.primary} style={styles.progressBar} />
          </View>
          <View style={styles.progressItem}>
            <Paragraph>Mobile Development</Paragraph>
            <ProgressBar progress={0.4} color={theme.colors.primary} style={styles.progressBar} />
          </View>
          <View style={styles.progressItem}>
            <Paragraph>Cloud Computing</Paragraph>
            <ProgressBar progress={0.3} color={theme.colors.primary} style={styles.progressBar} />
          </View>
        </Card.Content>
      </Card>

      {/* Achievements */}
      <Card style={styles.card}>
        <Card.Content>
          <Title>Achievements</Title>
          <List.Section>
            <List.Item
              title="Quick Learner"
              description="Completed 5 courses in a week"
              left={props => <List.Icon {...props} icon="trophy" />}
            />
            <List.Item
              title="Code Master"
              description="Solved 100 coding challenges"
              left={props => <List.Icon {...props} icon="star" />}
            />
            <List.Item
              title="Team Player"
              description="Helped 50 community members"
              left={props => <List.Icon {...props} icon="account-group" />}
            />
          </List.Section>
        </Card.Content>
      </Card>

      {/* Certifications */}
      <Card style={styles.card}>
        <Card.Content>
          <Title>Certifications</Title>
          <List.Section>
            <List.Item
              title="React Native Developer"
              description="Issued: Jan 2024"
              left={props => <List.Icon {...props} icon="certificate" />}
            />
            <List.Item
              title="AWS Cloud Practitioner"
              description="Issued: Dec 2023"
              left={props => <List.Icon {...props} icon="certificate" />}
            />
          </List.Section>
        </Card.Content>
      </Card>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  header: {
    alignItems: 'center',
    padding: 20,
    backgroundColor: '#fff',
  },
  avatar: {
    marginBottom: 10,
  },
  card: {
    margin: 10,
    elevation: 4,
  },
  progressItem: {
    marginVertical: 10,
  },
  progressBar: {
    height: 8,
    borderRadius: 4,
  },
});

export default ProfileScreen; 