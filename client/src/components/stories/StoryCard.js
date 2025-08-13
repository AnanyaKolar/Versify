import React from 'react';
import { Link } from 'react-router-dom';
import { FaHeart, FaEye, FaUser, FaBook } from 'react-icons/fa';
import styled from 'styled-components';

const Card = styled.div`
  background: white;
  border-radius: 12px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  overflow: hidden;
  transition: all 0.3s ease;
  cursor: pointer;
  
  &:hover {
    transform: translateY(-4px);
    box-shadow: 0 8px 25px rgba(0, 0, 0, 0.15);
  }
`;

const CoverImage = styled.div`
  height: 200px;
  background: ${props => props.image ? `url(${props.image})` : 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'};
  background-size: cover;
  background-position: center;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  font-size: 3rem;
  opacity: ${props => props.image ? 1 : 0.8};
`;

const CardContent = styled.div`
  padding: 20px;
`;

const Title = styled.h3`
  font-size: 1.25rem;
  font-weight: 600;
  color: #1e293b;
  margin-bottom: 8px;
  line-height: 1.4;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
`;

const Description = styled.p`
  color: #64748b;
  font-size: 0.9rem;
  line-height: 1.5;
  margin-bottom: 16px;
  display: -webkit-box;
  -webkit-line-clamp: 3;
  -webkit-box-orient: vertical;
  overflow: hidden;
`;

const Author = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
  color: #64748b;
  font-size: 0.85rem;
  margin-bottom: 12px;
`;

const AuthorAvatar = styled.div`
  width: 24px;
  height: 24px;
  border-radius: 50%;
  background: ${props => props.image ? `url(${props.image})` : '#3b82f6'};
  background-size: cover;
  background-position: center;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  font-size: 0.75rem;
  font-weight: 600;
`;

const Genre = styled.span`
  display: inline-block;
  background: #f1f5f9;
  color: #475569;
  padding: 4px 12px;
  border-radius: 20px;
  font-size: 0.75rem;
  font-weight: 500;
  margin-bottom: 12px;
`;

const Stats = styled.div`
  display: flex;
  align-items: center;
  gap: 16px;
  color: #64748b;
  font-size: 0.8rem;
`;

const Stat = styled.div`
  display: flex;
  align-items: center;
  gap: 4px;
`;

const StoryCard = ({ story }) => {
  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  const getInitials = (name) => {
    return name
      .split(' ')
      .map(word => word[0])
      .join('')
      .toUpperCase()
      .slice(0, 2);
  };

  return (
    <Link to={`/stories/${story._id}`} style={{ textDecoration: 'none' }}>
      <Card>
        <CoverImage image={story.coverImage}>
          {!story.coverImage && <FaBook />}
        </CoverImage>
        
        <CardContent>
          <Genre>{story.genre}</Genre>
          
          <Title>{story.title}</Title>
          
          <Description>{story.description}</Description>
          
          <Author>
            <AuthorAvatar image={story.author?.profilePicture}>
              {!story.author?.profilePicture && getInitials(story.author?.username || 'U')}
            </AuthorAvatar>
            <span>{story.author?.username || 'Unknown Author'}</span>
          </Author>
          
          <Stats>
            <Stat>
              <FaHeart />
              <span>{story.likes?.length || 0}</span>
            </Stat>
            <Stat>
              <FaEye />
              <span>{story.views || 0}</span>
            </Stat>
            <Stat>
              <span>{formatDate(story.createdAt)}</span>
            </Stat>
          </Stats>
        </CardContent>
      </Card>
    </Link>
  );
};

export default StoryCard; 