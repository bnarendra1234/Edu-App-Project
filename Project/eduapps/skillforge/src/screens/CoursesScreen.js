import React, { useState } from 'react';
import { View, ScrollView, StyleSheet, TouchableOpacity } from 'react-native';
import { Card, Title, Paragraph, Chip, Searchbar, Badge, Button, useTheme } from 'react-native-paper';
import { MaterialCommunityIcons } from '@expo/vector-icons';

const CoursesScreen = () => {
  const theme = useTheme();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [selectedLevel, setSelectedLevel] = useState(null);

  const categories = [
    'Web Development',
    'Mobile Development',
    'Cloud Computing',
    'DevOps',
    'Data Science',
    'Cybersecurity',
    'AI/ML',
    'Database',
    'Programming Languages',
    'Operating Systems',
    'Backend Development',
    'System Administration'
  ];

  const levels = [
    'Beginner',
    'Intermediate',
    'Advanced'
  ];

  const courses = [
    {
      id: 1,
      title: 'React Native Masterclass',
      description: 'Build cross-platform mobile apps with React Native',
      category: 'Mobile Development',
      level: 'Intermediate',
      duration: '12 hours',
      rating: 4.8,
      students: 1234,
      image: 'https://picsum.photos/700',
    },
    {
      id: 2,
      title: 'AWS Cloud Architecture',
      description: 'Master cloud infrastructure and deployment strategies',
      category: 'Cloud Computing',
      level: 'Advanced',
      duration: '15 hours',
      rating: 4.9,
      students: 2156,
      image: 'https://picsum.photos/701',
    },
    {
      id: 3,
      title: 'Python for Data Science',
      description: 'Learn data analysis and visualization with Python',
      category: 'Data Science',
      level: 'Beginner',
      duration: '10 hours',
      rating: 4.7,
      students: 3421,
      image: 'https://picsum.photos/702',
    },
    {
      id: 4,
      title: 'Java Programming Fundamentals',
      description: 'Master Java basics to advanced concepts including OOP and Collections',
      category: 'Programming Languages',
      level: 'Beginner',
      duration: '20 hours',
      rating: 4.9,
      students: 5632,
      image: 'https://picsum.photos/703',
    },
    {
      id: 5,
      title: 'Advanced Java Development',
      description: 'Deep dive into Spring Boot, Hibernate, and Microservices',
      category: 'Backend Development',
      level: 'Advanced',
      duration: '25 hours',
      rating: 4.8,
      students: 3245,
      image: 'https://picsum.photos/704',
    },
    {
      id: 6,
      title: 'SQL Mastery',
      description: 'Complete guide to SQL databases including MySQL and PostgreSQL',
      category: 'Database',
      level: 'Intermediate',
      duration: '18 hours',
      rating: 4.7,
      students: 4521,
      image: 'https://picsum.photos/705',
    },
    {
      id: 7,
      title: 'Advanced SQL and Database Design',
      description: 'Learn database optimization, indexing, and advanced queries',
      category: 'Database',
      level: 'Advanced',
      duration: '15 hours',
      rating: 4.8,
      students: 2890,
      image: 'https://picsum.photos/706',
    },
    {
      id: 8,
      title: 'Unix/Linux Administration',
      description: 'Master Unix/Linux systems, shell scripting, and system administration',
      category: 'Operating Systems',
      level: 'Intermediate',
      duration: '22 hours',
      rating: 4.9,
      students: 3156,
      image: 'https://picsum.photos/707',
    },
    {
      id: 9,
      title: 'Shell Scripting Masterclass',
      description: 'Advanced shell scripting for automation and system administration',
      category: 'System Administration',
      level: 'Advanced',
      duration: '12 hours',
      rating: 4.6,
      students: 2345,
      image: 'https://picsum.photos/708',
    },
    {
      id: 10,
      title: 'DevOps with Linux',
      description: 'Learn DevOps practices using Linux, Docker, and Kubernetes',
      category: 'DevOps',
      level: 'Advanced',
      duration: '28 hours',
      rating: 4.9,
      students: 4123,
      image: 'https://picsum.photos/709',
    },
    {
      id: 11,
      title: 'Database Administration',
      description: 'Complete guide to database administration and maintenance',
      category: 'Database',
      level: 'Advanced',
      duration: '20 hours',
      rating: 4.7,
      students: 1987,
      image: 'https://picsum.photos/710',
    },
    {
      id: 12,
      title: 'Full Stack Java Development',
      description: 'Build complete web applications with Spring Boot and React',
      category: 'Backend Development',
      level: 'Intermediate',
      duration: '30 hours',
      rating: 4.8,
      students: 3567,
      image: 'https://picsum.photos/711',
    },
    {
      id: 13,
      title: 'Network Security Fundamentals',
      description: 'Learn network security concepts and implementation',
      category: 'Cybersecurity',
      level: 'Intermediate',
      duration: '16 hours',
      rating: 4.7,
      students: 2876,
      image: 'https://picsum.photos/712',
    },
    {
      id: 14,
      title: 'Oracle Database Administration',
      description: 'Master Oracle database management and optimization',
      category: 'Database',
      level: 'Advanced',
      duration: '25 hours',
      rating: 4.8,
      students: 2345,
      image: 'https://picsum.photos/713',
    },
    {
      id: 15,
      title: 'Linux System Programming',
      description: 'Learn system programming concepts in Linux environment',
      category: 'Operating Systems',
      level: 'Advanced',
      duration: '20 hours',
      rating: 4.9,
      students: 1876,
      image: 'https://picsum.photos/714',
    }
  ];

  const filteredCourses = courses.filter(course => {
    const matchesCategory = !selectedCategory || course.category === selectedCategory;
    const matchesLevel = !selectedLevel || course.level === selectedLevel;
    const matchesSearch = course.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         course.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesLevel && matchesSearch;
  });

  const CourseCard = ({ course }) => (
    <Card style={styles.courseCard}>
      <Card.Cover source={{ uri: course.image }} />
      <Card.Content>
        <View style={styles.courseHeader}>
          <Title>{course.title}</Title>
          <Badge style={styles.levelBadge}>{course.level}</Badge>
        </View>
        <Paragraph>{course.description}</Paragraph>
        <View style={styles.courseStats}>
          <View style={styles.stat}>
            <MaterialCommunityIcons name="clock-outline" size={16} color={theme.colors.primary} />
            <Paragraph style={styles.statText}>{course.duration}</Paragraph>
          </View>
          <View style={styles.stat}>
            <MaterialCommunityIcons name="star" size={16} color={theme.colors.primary} />
            <Paragraph style={styles.statText}>{course.rating}</Paragraph>
          </View>
          <View style={styles.stat}>
            <MaterialCommunityIcons name="account-group" size={16} color={theme.colors.primary} />
            <Paragraph style={styles.statText}>{course.students}</Paragraph>
          </View>
        </View>
      </Card.Content>
      <Card.Actions>
        <Button mode="contained" onPress={() => console.log('Enroll pressed')}>
          Enroll Now
        </Button>
        <Button mode="outlined" onPress={() => console.log('Preview pressed')}>
          Preview
        </Button>
      </Card.Actions>
    </Card>
  );

  return (
    <View style={styles.container}>
      <Searchbar
        placeholder="Search courses"
        onChangeText={setSearchQuery}
        value={searchQuery}
        style={styles.searchBar}
      />

      <View style={styles.filtersContainer}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          <View style={styles.filterSection}>
            <Title style={styles.filterTitle}>Categories</Title>
            <ScrollView horizontal showsHorizontalScrollIndicator={false}>
              {categories.map((category) => (
                <Chip
                  key={category}
                  selected={selectedCategory === category}
                  onPress={() => setSelectedCategory(
                    selectedCategory === category ? null : category
                  )}
                  style={styles.filterChip}
                  mode="outlined"
                >
                  {category}
                </Chip>
              ))}
            </ScrollView>
          </View>
        </ScrollView>

        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          <View style={styles.filterSection}>
            <Title style={styles.filterTitle}>Level</Title>
            <ScrollView horizontal showsHorizontalScrollIndicator={false}>
              {levels.map((level) => (
                <Chip
                  key={level}
                  selected={selectedLevel === level}
                  onPress={() => setSelectedLevel(
                    selectedLevel === level ? null : level
                  )}
                  style={styles.filterChip}
                  mode="outlined"
                >
                  {level}
                </Chip>
              ))}
            </ScrollView>
          </View>
        </ScrollView>
      </View>

      <ScrollView style={styles.coursesContainer}>
        {filteredCourses.map((course) => (
          <CourseCard key={course.id} course={course} />
        ))}
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  searchBar: {
    margin: 10,
    elevation: 4,
  },
  filtersContainer: {
    paddingHorizontal: 10,
  },
  filterSection: {
    marginBottom: 10,
  },
  filterTitle: {
    fontSize: 16,
    marginBottom: 5,
  },
  filterChip: {
    marginRight: 8,
    marginBottom: 8,
  },
  coursesContainer: {
    flex: 1,
    padding: 10,
  },
  courseCard: {
    marginBottom: 15,
    elevation: 4,
  },
  courseHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  levelBadge: {
    backgroundColor: '#007AFF',
  },
  courseStats: {
    flexDirection: 'row',
    justifyContent: 'flex-start',
    marginTop: 10,
  },
  stat: {
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: 16,
  },
  statText: {
    marginLeft: 4,
    fontSize: 14,
  },
});

export default CoursesScreen; 