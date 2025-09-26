import React from 'react';
import { View, ScrollView, StyleSheet } from 'react-native';
import { Card, Title, Paragraph, Avatar, Button, Divider } from 'react-native-paper';

const CommunityScreen = () => {
  return (
    <ScrollView style={styles.container}>
      {/* Discussion Forums */}
      <Card style={styles.card}>
        <Card.Content>
          <Title>Discussion Forums</Title>
          <Divider style={styles.divider} />
          
          {/* Sample Forum Post */}
          <View style={styles.forumPost}>
            <View style={styles.postHeader}>
              <Avatar.Image size={40} source={{ uri: 'https://picsum.photos/200' }} />
              <View style={styles.postHeaderText}>
                <Title style={styles.postTitle}>Help with React Native Navigation</Title>
                <Paragraph style={styles.postMeta}>Posted by John Doe • 2h ago</Paragraph>
              </View>
            </View>
            <Paragraph numberOfLines={2}>
              I'm trying to implement nested navigation in my React Native app but running into some issues...
            </Paragraph>
            <View style={styles.postActions}>
              <Button icon="comment">12 replies</Button>
              <Button icon="share">Share</Button>
            </View>
          </View>

          <Divider style={styles.divider} />

          {/* Another Sample Post */}
          <View style={styles.forumPost}>
            <View style={styles.postHeader}>
              <Avatar.Image size={40} source={{ uri: 'https://picsum.photos/201' }} />
              <View style={styles.postHeaderText}>
                <Title style={styles.postTitle}>Best practices for API integration</Title>
                <Paragraph style={styles.postMeta}>Posted by Jane Smith • 5h ago</Paragraph>
              </View>
            </View>
            <Paragraph numberOfLines={2}>
              What are the current best practices for integrating RESTful APIs in a mobile app?
            </Paragraph>
            <View style={styles.postActions}>
              <Button icon="comment">8 replies</Button>
              <Button icon="share">Share</Button>
            </View>
          </View>
        </Card.Content>
      </Card>

      {/* Study Groups */}
      <Card style={styles.card}>
        <Card.Content>
          <Title>Study Groups</Title>
          <Paragraph>Join or create study groups</Paragraph>
          {/* Study group listings will go here */}
        </Card.Content>
        <Card.Actions>
          <Button icon="plus">Create Group</Button>
        </Card.Actions>
      </Card>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  card: {
    margin: 10,
    elevation: 4,
  },
  divider: {
    marginVertical: 10,
  },
  forumPost: {
    marginVertical: 10,
  },
  postHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  postHeaderText: {
    marginLeft: 10,
    flex: 1,
  },
  postTitle: {
    fontSize: 16,
  },
  postMeta: {
    fontSize: 12,
    color: '#666',
  },
  postActions: {
    flexDirection: 'row',
    justifyContent: 'flex-start',
    marginTop: 10,
  },
});

export default CommunityScreen; 