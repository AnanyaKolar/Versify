import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import styled from 'styled-components';
import { FaHeart, FaRegHeart, FaEye, FaComment, FaBookmark, FaShare, FaUser, FaCalendar, FaClock } from 'react-icons/fa';
import { toast } from 'react-toastify';
import axios from 'axios';
import { useAuth } from '../../context/AuthContext';
import LoadingSpinner from '../LoadingSpinner';

const StoryDetailContainer = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 20px;
`;

const StoryHeader = styled.div`
  display: flex;
  gap: 30px;
  margin-bottom: 40px;
  
  @media (max-width: 768px) {
    flex-direction: column;
  }
`;

const CoverSection = styled.div`
  flex-shrink: 0;
`;

const CoverImage = styled.img`
  width: 300px;
  height: 400px;
  object-fit: cover;
  border-radius: 8px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
`;

const StoryInfo = styled.div`
  flex: 1;
`;

const Title = styled.h1`
  font-size: 2.5rem;
  font-weight: 700;
  color: #333;
  margin-bottom: 10px;
`;

const Author = styled.div`
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 20px;
  cursor: pointer;
  
  &:hover {
    color: #ff6b6b;
  }
`;

const AuthorAvatar = styled.div`
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  font-weight: 600;
  font-size: 16px;
`;

const AuthorName = styled.span`
  font-weight: 600;
  color: #ff6b6b;
`;

const Description = styled.p`
  font-size: 1.1rem;
  line-height: 1.6;
  color: #666;
  margin-bottom: 20px;
`;

const MetaInfo = styled.div`
  display: flex;
  gap: 20px;
  margin-bottom: 20px;
  flex-wrap: wrap;
`;

const MetaItem = styled.div`
  display: flex;
  align-items: center;
  gap: 5px;
  color: #888;
  font-size: 0.9rem;
`;

const Genre = styled.span`
  background: #ff6b6b;
  color: white;
  padding: 4px 12px;
  border-radius: 20px;
  font-size: 0.8rem;
  font-weight: 600;
`;

const ActionButtons = styled.div`
  display: flex;
  gap: 15px;
  margin-bottom: 30px;
  flex-wrap: wrap;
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
  
  &.like {
    background: ${props => props.liked ? '#ff6b6b' : '#f8f9fa'};
    color: ${props => props.liked ? 'white' : '#333'};
    border: 2px solid ${props => props.liked ? '#ff6b6b' : '#e9ecef'};
    
    &:hover {
      background: ${props => props.liked ? '#ff5252' : '#e9ecef'};
    }
  }
  
  &.bookmark {
    background: #f8f9fa;
    color: #333;
    border: 2px solid #e9ecef;
    
    &:hover {
      background: #e9ecef;
    }
  }
  
  &.share {
    background: #28a745;
    color: white;
    border: 2px solid #28a745;
    
    &:hover {
      background: #218838;
    }
  }
`;

const ChaptersSection = styled.div`
  margin-top: 40px;
`;

const ChaptersTitle = styled.h2`
  font-size: 1.8rem;
  font-weight: 600;
  color: #333;
  margin-bottom: 20px;
`;

const ChapterList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 15px;
`;

const ChapterItem = styled.div`
  padding: 20px;
  border: 1px solid #e9ecef;
  border-radius: 8px;
  cursor: pointer;
  transition: all 0.3s ease;
  
  &:hover {
    border-color: #ff6b6b;
    box-shadow: 0 2px 8px rgba(255, 107, 107, 0.1);
  }
`;

const ChapterTitle = styled.h3`
  font-size: 1.2rem;
  font-weight: 600;
  color: #333;
  margin-bottom: 10px;
`;

const ChapterMeta = styled.div`
  display: flex;
  gap: 15px;
  color: #888;
  font-size: 0.9rem;
`;

const CommentsSection = styled.div`
  margin-top: 40px;
`;

const CommentsTitle = styled.h2`
  font-size: 1.8rem;
  font-weight: 600;
  color: #333;
  margin-bottom: 20px;
`;

const CommentForm = styled.form`
  margin-bottom: 30px;
`;

const CommentTextarea = styled.textarea`
  width: 100%;
  min-height: 100px;
  padding: 15px;
  border: 1px solid #e9ecef;
  border-radius: 8px;
  font-family: inherit;
  font-size: 1rem;
  resize: vertical;
  
  &:focus {
    outline: none;
    border-color: #ff6b6b;
  }
`;

const SubmitCommentButton = styled.button`
  background: #ff6b6b;
  color: white;
  border: none;
  padding: 10px 20px;
  border-radius: 25px;
  font-weight: 600;
  cursor: pointer;
  margin-top: 10px;
  
  &:hover {
    background: #ff5252;
  }
  
  &:disabled {
    background: #ccc;
    cursor: not-allowed;
  }
`;

const CommentList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 20px;
`;

const CommentItem = styled.div`
  padding: 20px;
  border: 1px solid #e9ecef;
  border-radius: 8px;
`;

const CommentHeader = styled.div`
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 10px;
`;

const CommentAuthor = styled.span`
  font-weight: 600;
  color: #333;
`;

const CommentDate = styled.span`
  color: #888;
  font-size: 0.9rem;
`;

const CommentText = styled.p`
  color: #666;
  line-height: 1.5;
`;

const StoryDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { isAuthenticated, user } = useAuth();
  
  const [story, setStory] = useState(null);
  const [loading, setLoading] = useState(true);
  const [liked, setLiked] = useState(false);
  const [comment, setComment] = useState('');
  const [submittingComment, setSubmittingComment] = useState(false);

  useEffect(() => {
    fetchStory();
  }, [id]);

  const fetchStory = async () => {
    try {
      const response = await axios.get(`/api/stories/${id}`);
      setStory(response.data);
      if (isAuthenticated && user) {
        setLiked(response.data.likes.includes(user.id));
      }
    } catch (error) {
      toast.error('Failed to load story');
      navigate('/');
    } finally {
      setLoading(false);
    }
  };

  const handleLike = async () => {
    if (!isAuthenticated) {
      toast.error('Please login to like stories');
      return;
    }

    try {
      const response = await axios.post(`/api/stories/${id}/like`, {}, {
        headers: { 'x-auth-token': localStorage.getItem('token') }
      });
      setStory(response.data);
      setLiked(response.data.likes.includes(user.id));
      toast.success(liked ? 'Removed from likes' : 'Added to likes');
    } catch (error) {
      toast.error('Failed to update like');
    }
  };

  const handleComment = async (e) => {
    e.preventDefault();
    if (!isAuthenticated) {
      toast.error('Please login to comment');
      return;
    }

    if (!comment.trim()) {
      toast.error('Please enter a comment');
      return;
    }

    setSubmittingComment(true);
    try {
      const response = await axios.post(`/api/stories/${id}/comment`, 
        { content: comment },
        { headers: { 'x-auth-token': localStorage.getItem('token') } }
      );
      setStory(response.data);
      setComment('');
      toast.success('Comment added successfully');
    } catch (error) {
      toast.error('Failed to add comment');
    } finally {
      setSubmittingComment(false);
    }
  };

  const handleShare = () => {
    navigator.share ? navigator.share({
      title: story.title,
      text: story.description,
      url: window.location.href
    }) : navigator.clipboard.writeText(window.location.href).then(() => {
      toast.success('Link copied to clipboard');
    });
  };

  if (loading) return <LoadingSpinner />;
  if (!story) return <div>Story not found</div>;

  return (
    <StoryDetailContainer>
      <StoryHeader>
        <CoverSection>
          <CoverImage 
            src={story.coverImage || 'https://via.placeholder.com/300x400/ff6b6b/ffffff?text=No+Cover'} 
            alt={story.title} 
          />
        </CoverSection>
        
        <StoryInfo>
          <Title>{story.title}</Title>
          
          <Author onClick={() => navigate(`/profile/${story.author._id}`)}>
            <AuthorAvatar>
              {story.author.username.charAt(0).toUpperCase()}
            </AuthorAvatar>
            <AuthorName>{story.author.username}</AuthorName>
          </Author>
          
          <Description>{story.description}</Description>
          
          <MetaInfo>
            <MetaItem>
              <FaCalendar />
              {new Date(story.createdAt).toLocaleDateString()}
            </MetaItem>
            <MetaItem>
              <FaEye />
              {story.views} views
            </MetaItem>
            <MetaItem>
              <FaClock />
              {story.readingTime} min read
            </MetaItem>
            <Genre>{story.genre}</Genre>
          </MetaInfo>
          
          <ActionButtons>
            <ActionButton 
              className="like" 
              liked={liked}
              onClick={handleLike}
            >
              {liked ? <FaHeart /> : <FaRegHeart />}
              {story.likes.length} Likes
            </ActionButton>
            
            <ActionButton className="bookmark">
              <FaBookmark />
              Save
            </ActionButton>
            
            <ActionButton className="share" onClick={handleShare}>
              <FaShare />
              Share
            </ActionButton>
          </ActionButtons>
        </StoryInfo>
      </StoryHeader>

      <ChaptersSection>
        <ChaptersTitle>Chapters</ChaptersTitle>
        <ChapterList>
          {story.chapters.map((chapter, index) => (
            <ChapterItem key={index}>
              <ChapterTitle>Chapter {index + 1}: {chapter.title}</ChapterTitle>
              <ChapterMeta>
                <span>{chapter.wordCount} words</span>
                <span>{new Date(chapter.createdAt).toLocaleDateString()}</span>
              </ChapterMeta>
            </ChapterItem>
          ))}
        </ChapterList>
      </ChaptersSection>

      <CommentsSection>
        <CommentsTitle>Comments ({story.comments.length})</CommentsTitle>
        
        {isAuthenticated && (
          <CommentForm onSubmit={handleComment}>
            <CommentTextarea
              placeholder="Share your thoughts..."
              value={comment}
              onChange={(e) => setComment(e.target.value)}
            />
            <SubmitCommentButton 
              type="submit" 
              disabled={submittingComment || !comment.trim()}
            >
              {submittingComment ? 'Posting...' : 'Post Comment'}
            </SubmitCommentButton>
          </CommentForm>
        )}
        
        <CommentList>
          {story.comments.map((comment, index) => (
            <CommentItem key={index}>
              <CommentHeader>
                <FaUser />
                <CommentAuthor>{comment.author.username}</CommentAuthor>
                <CommentDate>
                  {new Date(comment.createdAt).toLocaleDateString()}
                </CommentDate>
              </CommentHeader>
              <CommentText>{comment.content}</CommentText>
            </CommentItem>
          ))}
        </CommentList>
      </CommentsSection>
    </StoryDetailContainer>
  );
};

export default StoryDetail; 