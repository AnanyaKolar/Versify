import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import styled from 'styled-components';
import { FaUser, FaBook, FaUsers, FaUserPlus, FaUserCheck, FaEdit, FaHeart, FaEye, FaCalendar } from 'react-icons/fa';
import { toast } from 'react-toastify';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import LoadingSpinner from './LoadingSpinner';
import StoryCard from './stories/StoryCard';

const ProfileContainer = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 20px;
`;

const ProfileHeader = styled.div`
  background: white;
  border-radius: 12px;
  padding: 30px;
  margin-bottom: 30px;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
  display: flex;
  gap: 30px;
  align-items: center;
  
  @media (max-width: 768px) {
    flex-direction: column;
    text-align: center;
  }
`;

const ProfileAvatar = styled.div`
  width: 120px;
  height: 120px;
  border-radius: 50%;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  font-weight: 700;
  font-size: 48px;
  flex-shrink: 0;
`;

const ProfileInfo = styled.div`
  flex: 1;
`;

const Username = styled.h1`
  font-size: 2.5rem;
  font-weight: 700;
  color: #333;
  margin-bottom: 10px;
`;

const Bio = styled.p`
  font-size: 1.1rem;
  color: #666;
  line-height: 1.6;
  margin-bottom: 20px;
`;

const ProfileStats = styled.div`
  display: flex;
  gap: 30px;
  margin-bottom: 20px;
  
  @media (max-width: 768px) {
    justify-content: center;
  }
`;

const StatItem = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
  color: #666;
  font-weight: 600;
`;

const ProfileActions = styled.div`
  display: flex;
  gap: 15px;
  
  @media (max-width: 768px) {
    justify-content: center;
  }
`;

const ActionButton = styled.button`
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 10px 20px;
  border: none;
  border-radius: 25px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  
  &.follow {
    background: #ff6b6b;
    color: white;
    
    &:hover {
      background: #ff5252;
    }
  }
  
  &.following {
    background: #28a745;
    color: white;
    
    &:hover {
      background: #218838;
    }
  }
  
  &.edit {
    background: #6c757d;
    color: white;
    
    &:hover {
      background: #5a6268;
    }
  }
`;

const ProfileTabs = styled.div`
  display: flex;
  gap: 0;
  margin-bottom: 30px;
  background: white;
  border-radius: 12px;
  overflow: hidden;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
`;

const TabButton = styled.button`
  flex: 1;
  padding: 15px 20px;
  border: none;
  background: ${props => props.active ? '#ff6b6b' : 'white'};
  color: ${props => props.active ? 'white' : '#333'};
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  
  &:hover {
    background: ${props => props.active ? '#ff5252' : '#f8f9fa'};
  }
`;

const TabContent = styled.div`
  background: white;
  border-radius: 12px;
  padding: 30px;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
`;

const StoriesGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: 20px;
`;

const EmptyState = styled.div`
  text-align: center;
  padding: 60px 20px;
  color: #666;
`;

const EmptyStateIcon = styled.div`
  font-size: 4rem;
  margin-bottom: 20px;
  opacity: 0.5;
`;

const EmptyStateText = styled.h3`
  font-size: 1.5rem;
  margin-bottom: 10px;
  color: #333;
`;

const EmptyStateDescription = styled.p`
  font-size: 1.1rem;
  color: #666;
`;

const FollowersList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 15px;
`;

const FollowerItem = styled.div`
  display: flex;
  align-items: center;
  gap: 15px;
  padding: 15px;
  border: 1px solid #e9ecef;
  border-radius: 8px;
  cursor: pointer;
  transition: all 0.3s ease;
  
  &:hover {
    border-color: #ff6b6b;
    box-shadow: 0 2px 8px rgba(255, 107, 107, 0.1);
  }
`;

const FollowerAvatar = styled.div`
  width: 50px;
  height: 50px;
  border-radius: 50%;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  font-weight: 600;
  font-size: 20px;
`;

const FollowerInfo = styled.div`
  flex: 1;
`;

const FollowerName = styled.div`
  font-weight: 600;
  color: #333;
  margin-bottom: 5px;
`;

const FollowerStats = styled.div`
  font-size: 0.9rem;
  color: #666;
`;

const Profile = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user: currentUser, isAuthenticated } = useAuth();
  
  const [user, setUser] = useState(null);
  const [stories, setStories] = useState([]);
  const [followers, setFollowers] = useState([]);
  const [following, setFollowing] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('stories');
  const [isFollowing, setIsFollowing] = useState(false);
  const [isOwnProfile, setIsOwnProfile] = useState(false);

  useEffect(() => {
    fetchUserData();
  }, [id]);

  const fetchUserData = async () => {
    try {
      const [userResponse, storiesResponse, followersResponse, followingResponse] = await Promise.all([
        axios.get(`/api/users/${id}`),
        axios.get(`/api/users/${id}/stories`),
        axios.get(`/api/users/${id}/followers`),
        axios.get(`/api/users/${id}/following`)
      ]);

      setUser(userResponse.data);
      setStories(storiesResponse.data);
      setFollowers(followersResponse.data);
      setFollowing(followingResponse.data);
      
      setIsOwnProfile(isAuthenticated && currentUser && currentUser.id === id);
      setIsFollowing(userResponse.data.followers.includes(currentUser?.id));
    } catch (error) {
      toast.error('Failed to load user profile');
      navigate('/');
    } finally {
      setLoading(false);
    }
  };

  const handleFollow = async () => {
    if (!isAuthenticated) {
      toast.error('Please login to follow users');
      return;
    }

    try {
      const response = await axios.post(`/api/users/follow/${id}`, {}, {
        headers: { 'x-auth-token': localStorage.getItem('token') }
      });
      
      setIsFollowing(response.data.following);
      setUser(response.data.user);
      toast.success(isFollowing ? 'Unfollowed successfully' : 'Followed successfully');
    } catch (error) {
      toast.error('Failed to update follow status');
    }
  };

  const handleEditProfile = () => {
    // TODO: Implement edit profile functionality
    toast.info('Edit profile feature coming soon!');
  };

  if (loading) return <LoadingSpinner />;
  if (!user) return <div>User not found</div>;

  return (
    <ProfileContainer>
      <ProfileHeader>
        <ProfileAvatar>
          {user.username.charAt(0).toUpperCase()}
        </ProfileAvatar>
        
        <ProfileInfo>
          <Username>{user.username}</Username>
          <Bio>{user.bio || 'No bio available'}</Bio>
          
          <ProfileStats>
            <StatItem>
              <FaBook />
              {stories.length} Stories
            </StatItem>
            <StatItem>
              <FaUsers />
              {followers.length} Followers
            </StatItem>
            <StatItem>
              <FaUser />
              {following.length} Following
            </StatItem>
          </ProfileStats>
          
          <ProfileActions>
            {!isOwnProfile && (
              <ActionButton
                className={isFollowing ? 'following' : 'follow'}
                onClick={handleFollow}
              >
                {isFollowing ? <FaUserCheck /> : <FaUserPlus />}
                {isFollowing ? 'Following' : 'Follow'}
              </ActionButton>
            )}
            
            {isOwnProfile && (
              <ActionButton className="edit" onClick={handleEditProfile}>
                <FaEdit />
                Edit Profile
              </ActionButton>
            )}
          </ProfileActions>
        </ProfileInfo>
      </ProfileHeader>

      <ProfileTabs>
        <TabButton
          active={activeTab === 'stories'}
          onClick={() => setActiveTab('stories')}
        >
          <FaBook /> Stories ({stories.length})
        </TabButton>
        <TabButton
          active={activeTab === 'followers'}
          onClick={() => setActiveTab('followers')}
        >
          <FaUsers /> Followers ({followers.length})
        </TabButton>
        <TabButton
          active={activeTab === 'following'}
          onClick={() => setActiveTab('following')}
        >
          <FaUser /> Following ({following.length})
        </TabButton>
      </ProfileTabs>

      <TabContent>
        {activeTab === 'stories' && (
          <>
            {stories.length > 0 ? (
              <StoriesGrid>
                {stories.map(story => (
                  <StoryCard key={story._id} story={story} />
                ))}
              </StoriesGrid>
            ) : (
              <EmptyState>
                <EmptyStateIcon>📚</EmptyStateIcon>
                <EmptyStateText>No stories yet</EmptyStateText>
                <EmptyStateDescription>
                  {isOwnProfile 
                    ? "Start writing your first story to share with the world!"
                    : "This user hasn't published any stories yet."
                  }
                </EmptyStateDescription>
                {isOwnProfile && (
                  <ActionButton
                    className="follow"
                    onClick={() => navigate('/create-story')}
                    style={{ marginTop: '20px' }}
                  >
                    <FaBook />
                    Write Your First Story
                  </ActionButton>
                )}
              </EmptyState>
            )}
          </>
        )}

        {activeTab === 'followers' && (
          <>
            {followers.length > 0 ? (
              <FollowersList>
                {followers.map(follower => (
                  <FollowerItem key={follower._id} onClick={() => navigate(`/profile/${follower._id}`)}>
                    <FollowerAvatar>
                      {follower.username.charAt(0).toUpperCase()}
                    </FollowerAvatar>
                    <FollowerInfo>
                      <FollowerName>{follower.username}</FollowerName>
                      <FollowerStats>
                        {follower.stories?.length || 0} stories • {follower.followers?.length || 0} followers
                      </FollowerStats>
                    </FollowerInfo>
                  </FollowerItem>
                ))}
              </FollowersList>
            ) : (
              <EmptyState>
                <EmptyStateIcon>👥</EmptyStateIcon>
                <EmptyStateText>No followers yet</EmptyStateText>
                <EmptyStateDescription>
                  {isOwnProfile 
                    ? "Share your stories to get followers!"
                    : "This user doesn't have any followers yet."
                  }
                </EmptyStateDescription>
              </EmptyState>
            )}
          </>
        )}

        {activeTab === 'following' && (
          <>
            {following.length > 0 ? (
              <FollowersList>
                {following.map(followed => (
                  <FollowerItem key={followed._id} onClick={() => navigate(`/profile/${followed._id}`)}>
                    <FollowerAvatar>
                      {followed.username.charAt(0).toUpperCase()}
                    </FollowerAvatar>
                    <FollowerInfo>
                      <FollowerName>{followed.username}</FollowerName>
                      <FollowerStats>
                        {followed.stories?.length || 0} stories • {followed.followers?.length || 0} followers
                      </FollowerStats>
                    </FollowerInfo>
                  </FollowerItem>
                ))}
              </FollowersList>
            ) : (
              <EmptyState>
                <EmptyStateIcon>👤</EmptyStateIcon>
                <EmptyStateText>Not following anyone yet</EmptyStateText>
                <EmptyStateDescription>
                  {isOwnProfile 
                    ? "Discover and follow other writers to see their stories in your feed!"
                    : "This user isn't following anyone yet."
                  }
                </EmptyStateDescription>
              </EmptyState>
            )}
          </>
        )}
      </TabContent>
    </ProfileContainer>
  );
};

export default Profile; 