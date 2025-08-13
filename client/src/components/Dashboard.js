import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import axios from 'axios';
import { FaPlus, FaBook, FaHeart, FaEye } from 'react-icons/fa';
import styled from 'styled-components';
import StoryCard from './stories/StoryCard';

const DashboardContainer = styled.div`
  min-height: calc(100vh - 70px);
  background: #f8fafc;
  padding: 40px 0;
`;

const Container = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 20px;
`;

const Header = styled.div`
  background: white;
  border-radius: 12px;
  padding: 30px;
  margin-bottom: 30px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
`;

const WelcomeText = styled.h1`
  font-size: 2rem;
  font-weight: 700;
  color: #1e293b;
  margin-bottom: 10px;
`;

const Subtitle = styled.p`
  color: #64748b;
  font-size: 1.1rem;
  margin-bottom: 20px;
`;

const ActionButton = styled(Link)`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  background: #3b82f6;
  color: white;
  padding: 12px 24px;
  border-radius: 8px;
  text-decoration: none;
  font-weight: 500;
  transition: background-color 0.2s ease;
  
  &:hover {
    background: #2563eb;
  }
`;

const StatsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 20px;
  margin-bottom: 40px;
`;

const StatCard = styled.div`
  background: white;
  border-radius: 12px;
  padding: 24px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
`;

const StatTitle = styled.h3`
  font-size: 1.1rem;
  font-weight: 600;
  color: #374151;
  margin-bottom: 8px;
`;

const StatValue = styled.div`
  font-size: 2rem;
  font-weight: 700;
  color: #3b82f6;
`;

const Section = styled.section`
  background: white;
  border-radius: 12px;
  padding: 30px;
  margin-bottom: 30px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
`;

const SectionTitle = styled.h2`
  font-size: 1.5rem;
  font-weight: 600;
  color: #1e293b;
  margin-bottom: 20px;
`;

const StoriesGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: 20px;
`;

const EmptyState = styled.div`
  text-align: center;
  padding: 40px;
  color: #64748b;
`;

const Dashboard = () => {
  const { user } = useAuth();
  const [userStories, setUserStories] = useState([]);
  const [stats, setStats] = useState({
    totalStories: 0,
    totalViews: 0,
    totalLikes: 0
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchUserData();
  }, []);

  const fetchUserData = async () => {
    try {
      const token = localStorage.getItem('token');
      const config = {
        headers: { 'x-auth-token': token }
      };

      const [storiesRes, profileRes] = await Promise.all([
        axios.get(`/api/users/${user._id}/stories`, config),
        axios.get('/api/users/profile', config)
      ]);

      setUserStories(storiesRes.data);
      
      // Calculate stats
      const totalViews = storiesRes.data.reduce((sum, story) => sum + (story.views || 0), 0);
      const totalLikes = storiesRes.data.reduce((sum, story) => sum + (story.likes?.length || 0), 0);
      
      setStats({
        totalStories: storiesRes.data.length,
        totalViews,
        totalLikes
      });
    } catch (error) {
      console.error('Error fetching user data:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <div>Loading dashboard...</div>;
  }

  return (
    <DashboardContainer>
      <Container>
        <Header>
          <WelcomeText>Welcome back, {user?.username}!</WelcomeText>
          <Subtitle>Manage your stories and track your progress</Subtitle>
          <ActionButton to="/create-story">
            <FaPlus />
            Write New Story
          </ActionButton>
        </Header>

        <StatsGrid>
          <StatCard>
            <StatTitle>Total Stories</StatTitle>
            <StatValue>{stats.totalStories}</StatValue>
          </StatCard>
          <StatCard>
            <StatTitle>Total Views</StatTitle>
            <StatValue>{stats.totalViews}</StatValue>
          </StatCard>
          <StatCard>
            <StatTitle>Total Likes</StatTitle>
            <StatValue>{stats.totalLikes}</StatValue>
          </StatCard>
        </StatsGrid>

        <Section>
          <SectionTitle>Your Stories</SectionTitle>
          {userStories.length > 0 ? (
            <StoriesGrid>
              {userStories.map((story) => (
                <StoryCard key={story._id} story={story} />
              ))}
            </StoriesGrid>
          ) : (
            <EmptyState>
              <FaBook size={48} />
              <h3>No stories yet</h3>
              <p>Start writing your first story to see it here!</p>
              <ActionButton to="/create-story" style={{ marginTop: '16px' }}>
                <FaPlus />
                Write Your First Story
              </ActionButton>
            </EmptyState>
          )}
        </Section>
      </Container>
    </DashboardContainer>
  );
};

export default Dashboard; 