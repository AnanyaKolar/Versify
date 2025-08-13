import React, { useState, useEffect } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import axios from 'axios';
import { FaHeart, FaEye, FaUser, FaBook, FaPen, FaUsers } from 'react-icons/fa';
import styled from 'styled-components';
import StoryCard from './stories/StoryCard';

const LandingContainer = styled.div`
  min-height: 100vh;
  background: linear-gradient(135deg, #e0e7ff 0%, #c7d2fe 50%, #a5b4fc 100%);
`;

const HeroSection = styled.div`
  min-height: 100vh;
  display: flex;
  align-items: center;
  padding: 0;
  position: relative;
  overflow: hidden;
`;

const HeroContent = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 20px;
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 60px;
  align-items: center;
  
  @media (max-width: 768px) {
    grid-template-columns: 1fr;
    text-align: center;
  }
`;

const LeftContent = styled.div`
  color: #1f2937;
`;

const HeroTitle = styled.h1`
  font-size: 4rem;
  font-weight: 800;
  margin-bottom: 16px;
  line-height: 1.1;
  
  .gradient-text {
    background: linear-gradient(135deg, #8b5cf6 0%, #3b82f6 100%);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
  }
  
  @media (max-width: 768px) {
    font-size: 2.5rem;
  }
`;

const HeroSubtitle = styled.p`
  font-size: 1.25rem;
  color: #6b7280;
  margin-bottom: 40px;
  line-height: 1.6;
`;

const CTAButtons = styled.div`
  display: flex;
  gap: 16px;
  margin-bottom: 32px;
  
  @media (max-width: 768px) {
    flex-direction: column;
    align-items: center;
  }
`;

const CTAButton = styled(Link)`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 16px 32px;
  border-radius: 12px;
  font-size: 16px;
  font-weight: 600;
  text-decoration: none;
  cursor: pointer;
  transition: all 0.3s ease;
  gap: 8px;
  
  &.btn-primary {
    background: linear-gradient(135deg, #8b5cf6 0%, #3b82f6 100%);
    color: white;
    box-shadow: 0 4px 15px rgba(139, 92, 246, 0.3);
    
    &:hover {
      transform: translateY(-2px);
      box-shadow: 0 8px 25px rgba(139, 92, 246, 0.4);
    }
  }
  
  &.btn-secondary {
    background: white;
    color: #374151;
    border: 2px solid #e5e7eb;
    
    &:hover {
      border-color: #8b5cf6;
      color: #8b5cf6;
      transform: translateY(-2px);
    }
  }
`;

const CommunityPrompt = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
  color: #6b7280;
  font-size: 14px;
  
  @media (max-width: 768px) {
    justify-content: center;
  }
`;

const RightContent = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
`;

const IllustrationContainer = styled.div`
  position: relative;
  width: 100%;
  max-width: 500px;
  height: 400px;
  background: linear-gradient(135deg, #8b5cf6 0%, #3b82f6 100%);
  border-radius: 20px;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 20px 40px rgba(139, 92, 246, 0.3);
`;

const IllustrationContent = styled.div`
  position: relative;
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
`;

const Table = styled.div`
  position: absolute;
  bottom: 20%;
  left: 50%;
  transform: translateX(-50%);
  width: 80%;
  height: 60px;
  background: rgba(255, 255, 255, 0.2);
  border-radius: 12px;
  backdrop-filter: blur(10px);
`;

const Character = styled.div`
  position: absolute;
  width: 60px;
  height: 80px;
  background: ${props => props.color};
  border-radius: 50% 50% 0 0;
  
  &.character-1 {
    bottom: 25%;
    left: 20%;
  }
  
  &.character-2 {
    bottom: 25%;
    left: 50%;
    transform: translateX(-50%);
  }
  
  &.character-3 {
    bottom: 25%;
    right: 20%;
  }
`;

const FloatingBook = styled.div`
  position: absolute;
  width: 40px;
  height: 50px;
  background: ${props => props.color};
  border-radius: 8px;
  animation: float 3s ease-in-out infinite;
  
  &.book-1 {
    top: 20%;
    left: 15%;
    animation-delay: 0s;
  }
  
  &.book-2 {
    top: 30%;
    right: 20%;
    animation-delay: 1s;
  }
  
  &.book-3 {
    top: 15%;
    right: 35%;
    animation-delay: 2s;
  }
  
  @keyframes float {
    0%, 100% { transform: translateY(0px); }
    50% { transform: translateY(-10px); }
  }
`;

const FloatingIcon = styled.div`
  position: absolute;
  width: 20px;
  height: 20px;
  background: rgba(255, 255, 255, 0.8);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 10px;
  color: #8b5cf6;
  animation: float 2s ease-in-out infinite;
  
  &.icon-1 {
    top: 40%;
    left: 10%;
    animation-delay: 0.5s;
  }
  
  &.icon-2 {
    top: 25%;
    right: 10%;
    animation-delay: 1.5s;
  }
`;

const Plant = styled.div`
  position: absolute;
  bottom: 15%;
  right: 10%;
  width: 40px;
  height: 60px;
  background: linear-gradient(135deg, #10b981 0%, #059669 100%);
  border-radius: 50% 50% 0 0;
  
  &::before {
    content: '';
    position: absolute;
    top: -10px;
    left: 50%;
    transform: translateX(-50%);
    width: 30px;
    height: 30px;
    background: #10b981;
    border-radius: 50%;
  }
`;

const LogoIcon = styled(FaBook)`
  position: absolute;
  top: 10%;
  right: 10%;
  font-size: 24px;
  color: rgba(255, 255, 255, 0.6);
`;

const GenreSection = styled.section`
  background: white;
  padding: 80px 0;
`;

const Container = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 20px;
`;

const SectionTitle = styled.h2`
  font-size: 2.5rem;
  font-weight: 600;
  text-align: center;
  margin-bottom: 50px;
  color: #1e293b;
`;

const GenreGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 20px;
  margin-bottom: 60px;
`;

const GenreCard = styled.div`
  background: linear-gradient(135deg, #f8fafc 0%, #e2e8f0 100%);
  border-radius: 16px;
  padding: 30px 20px;
  text-align: center;
  cursor: pointer;
  transition: all 0.3s ease;
  border: 2px solid transparent;
  
  &:hover {
    transform: translateY(-5px);
    box-shadow: 0 10px 25px rgba(0, 0, 0, 0.15);
    border-color: #8b5cf6;
  }
`;

const GenreIcon = styled.div`
  font-size: 2.5rem;
  margin-bottom: 15px;
  color: #8b5cf6;
`;

const GenreName = styled.h3`
  font-size: 1.25rem;
  font-weight: 600;
  color: #1e293b;
  margin-bottom: 8px;
`;

const GenreDescription = styled.p`
  font-size: 0.9rem;
  color: #64748b;
  line-height: 1.5;
`;

const StoriesSection = styled.section`
  background: #f8fafc;
  padding: 60px 0;
`;

const StoriesGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: 30px;
  margin-top: 40px;
`;

const EmptyState = styled.div`
  text-align: center;
  padding: 60px 20px;
  color: #64748b;
`;

const EmptyIcon = styled(FaBook)`
  font-size: 4rem;
  margin-bottom: 20px;
  opacity: 0.5;
`;

const LoadingSpinner = styled.div`
  text-align: center;
  padding: 40px;
  color: #64748b;
`;

const genres = [
  {
    name: 'Fiction',
    description: 'Imaginative stories and creative narratives',
    icon: '📚',
    color: '#8b5cf6'
  },
  {
    name: 'Non-Fiction',
    description: 'Real stories and factual accounts',
    icon: '📖',
    color: '#10b981'
  },
  {
    name: 'Murder Mysteries',
    description: 'Thrilling detective stories and crime fiction',
    icon: '🔍',
    color: '#ef4444'
  },
  {
    name: 'Romance',
    description: 'Love stories and romantic fiction',
    icon: '💕',
    color: '#ec4899'
  },
  {
    name: 'Fantasy',
    description: 'Magical worlds and supernatural tales',
    icon: '🐉',
    color: '#8b5cf6'
  },
  {
    name: 'Science Fiction',
    description: 'Futuristic stories and technological adventures',
    icon: '🚀',
    color: '#06b6d4'
  },
  {
    name: 'Horror',
    description: 'Spine-chilling stories and supernatural horror',
    icon: '👻',
    color: '#7c3aed'
  },
  {
    name: 'Adventure',
    description: 'Action-packed stories and thrilling journeys',
    icon: '🗺️',
    color: '#f59e0b'
  },
  {
    name: 'Drama',
    description: 'Emotional stories and character-driven narratives',
    icon: '🎭',
    color: '#84cc16'
  },
  {
    name: 'Comedy',
    description: 'Humorous stories and lighthearted tales',
    icon: '😄',
    color: '#f97316'
  },
  {
    name: 'Poetry',
    description: 'Beautiful verses and lyrical expressions',
    icon: '✍️',
    color: '#a855f7'
  },
  {
    name: 'Biography',
    description: 'Life stories and personal histories',
    icon: '👤',
    color: '#14b8a6'
  }
];

const LandingPage = () => {
  const [searchParams] = useSearchParams();
  const [stories, setStories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedGenre, setSelectedGenre] = useState(null);

  const searchQuery = searchParams.get('search');
  const genreFilter = searchParams.get('genre');

  useEffect(() => {
    fetchStories();
  }, [searchQuery, genreFilter]);

  const fetchStories = async () => {
    try {
      setLoading(true);
      const params = new URLSearchParams();
      if (searchQuery) params.append('search', searchQuery);
      if (genreFilter) params.append('genre', genreFilter);
      
      const response = await axios.get(`/api/stories?${params.toString()}`);
      setStories(response.data.stories || []);
    } catch (error) {
      console.error('Error fetching stories:', error);
      setStories([]);
    } finally {
      setLoading(false);
    }
  };

  const handleGenreClick = (genre) => {
    setSelectedGenre(genre);
    // You can implement navigation to genre-specific page here
    console.log('Selected genre:', genre);
  };

  return (
    <LandingContainer>
      <HeroSection>
        <HeroContent>
          <LeftContent>
            <HeroTitle>
              Welcome to <span className="gradient-text">Versify</span>
            </HeroTitle>
            <HeroSubtitle>
              Where imagination comes to life.
            </HeroSubtitle>
            <CTAButtons>
              <CTAButton to="/stories" className="btn-primary">
                <FaBook />
                Start Reading
              </CTAButton>
              <CTAButton to="/create-story" className="btn-secondary">
                <FaPen />
                Write Your Story
              </CTAButton>
            </CTAButtons>
            <CommunityPrompt>
              <FaUsers />
              Join the community that's redefining storytelling
            </CommunityPrompt>
          </LeftContent>
          
          <RightContent>
            <IllustrationContainer>
              <IllustrationContent>
                <Table />
                <Character className="character-1" color="#f97316" />
                <Character className="character-2" color="#3b82f6" />
                <Character className="character-3" color="#8b5cf6" />
                <FloatingBook className="book-1" color="#ef4444" />
                <FloatingBook className="book-2" color="#3b82f6" />
                <FloatingBook className="book-3" color="#10b981" />
                <FloatingIcon className="icon-1">
                  <FaHeart />
                </FloatingIcon>
                <FloatingIcon className="icon-2">
                  <FaEye />
                </FloatingIcon>
                <Plant />
                <LogoIcon />
              </IllustrationContent>
            </IllustrationContainer>
          </RightContent>
        </HeroContent>
      </HeroSection>

      <GenreSection>
        <Container>
          <SectionTitle>Explore Genres</SectionTitle>
          <GenreGrid>
            {genres.map((genre) => (
              <GenreCard
                key={genre.name}
                onClick={() => handleGenreClick(genre.name)}
              >
                <GenreIcon>{genre.icon}</GenreIcon>
                <GenreName>{genre.name}</GenreName>
                <GenreDescription>{genre.description}</GenreDescription>
              </GenreCard>
            ))}
          </GenreGrid>
        </Container>
      </GenreSection>

      <StoriesSection>
        <Container>
          <SectionTitle>
            {searchQuery ? `Search Results for "${searchQuery}"` : 
             genreFilter ? `${genreFilter} Stories` : 
             'Featured Stories'}
          </SectionTitle>
          
          {loading ? (
            <LoadingSpinner>Loading stories...</LoadingSpinner>
          ) : stories.length > 0 ? (
            <StoriesGrid>
              {stories.map((story) => (
                <StoryCard key={story._id} story={story} />
              ))}
            </StoriesGrid>
          ) : (
            <EmptyState>
              <EmptyIcon />
              <h3>No stories found</h3>
              <p>Try adjusting your search or browse different genres</p>
            </EmptyState>
          )}
        </Container>
      </StoriesSection>
    </LandingContainer>
  );
};

export default LandingPage; 