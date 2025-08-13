import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import styled from 'styled-components';
import { FaPlus, FaTrash, FaSave, FaEye, FaUpload } from 'react-icons/fa';
import { toast } from 'react-toastify';
import axios from 'axios';
import { useAuth } from '../../context/AuthContext';
import LoadingSpinner from '../LoadingSpinner';

const CreateStoryContainer = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 20px;
`;

const Form = styled.form`
  display: flex;
  flex-direction: column;
  gap: 30px;
`;

const Section = styled.div`
  background: white;
  padding: 30px;
  border-radius: 12px;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
`;

const SectionTitle = styled.h2`
  font-size: 1.5rem;
  font-weight: 600;
  color: #333;
  margin-bottom: 20px;
  display: flex;
  align-items: center;
  gap: 10px;
`;

const FormGroup = styled.div`
  margin-bottom: 20px;
`;

const Label = styled.label`
  display: block;
  font-weight: 600;
  color: #333;
  margin-bottom: 8px;
`;

const Input = styled.input`
  width: 100%;
  padding: 12px 16px;
  border: 2px solid #e9ecef;
  border-radius: 8px;
  font-size: 1rem;
  transition: border-color 0.3s ease;
  
  &:focus {
    outline: none;
    border-color: #ff6b6b;
  }
`;

const Textarea = styled.textarea`
  width: 100%;
  min-height: 120px;
  padding: 12px 16px;
  border: 2px solid #e9ecef;
  border-radius: 8px;
  font-size: 1rem;
  font-family: inherit;
  resize: vertical;
  transition: border-color 0.3s ease;
  
  &:focus {
    outline: none;
    border-color: #ff6b6b;
  }
`;

const Select = styled.select`
  width: 100%;
  padding: 12px 16px;
  border: 2px solid #e9ecef;
  border-radius: 8px;
  font-size: 1rem;
  background: white;
  cursor: pointer;
  
  &:focus {
    outline: none;
    border-color: #ff6b6b;
  }
`;

const CoverImageSection = styled.div`
  display: flex;
  gap: 20px;
  align-items: flex-start;
  
  @media (max-width: 768px) {
    flex-direction: column;
  }
`;

const CoverPreview = styled.div`
  flex-shrink: 0;
  width: 200px;
  height: 280px;
  border: 2px dashed #e9ecef;
  border-radius: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: #f8f9fa;
  cursor: pointer;
  transition: all 0.3s ease;
  
  &:hover {
    border-color: #ff6b6b;
    background: #fff5f5;
  }
  
  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    border-radius: 6px;
  }
`;

const CoverUploadInfo = styled.div`
  flex: 1;
  color: #666;
  font-size: 0.9rem;
  line-height: 1.5;
`;

const ChaptersSection = styled.div`
  display: flex;
  flex-direction: column;
  gap: 20px;
`;

const ChapterItem = styled.div`
  border: 2px solid #e9ecef;
  border-radius: 8px;
  padding: 20px;
  position: relative;
`;

const ChapterHeader = styled.div`
  display: flex;
  justify-content: between;
  align-items: center;
  margin-bottom: 15px;
`;

const ChapterTitle = styled.h3`
  font-size: 1.2rem;
  font-weight: 600;
  color: #333;
  margin: 0;
`;

const ChapterActions = styled.div`
  display: flex;
  gap: 10px;
`;

const ActionButton = styled.button`
  padding: 8px 12px;
  border: none;
  border-radius: 6px;
  font-size: 0.9rem;
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 5px;
  transition: all 0.3s ease;
  
  &.preview {
    background: #28a745;
    color: white;
    
    &:hover {
      background: #218838;
    }
  }
  
  &.delete {
    background: #dc3545;
    color: white;
    
    &:hover {
      background: #c82333;
    }
  }
`;

const AddChapterButton = styled.button`
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 15px 20px;
  border: 2px dashed #e9ecef;
  border-radius: 8px;
  background: white;
  color: #666;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  
  &:hover {
    border-color: #ff6b6b;
    color: #ff6b6b;
  }
`;

const FormActions = styled.div`
  display: flex;
  gap: 15px;
  justify-content: flex-end;
  padding-top: 20px;
  border-top: 1px solid #e9ecef;
`;

const SubmitButton = styled.button`
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 12px 24px;
  border: none;
  border-radius: 25px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  
  &.save {
    background: #6c757d;
    color: white;
    
    &:hover {
      background: #5a6268;
    }
  }
  
  &.publish {
    background: #ff6b6b;
    color: white;
    
    &:hover {
      background: #ff5252;
    }
  }
  
  &:disabled {
    background: #ccc;
    cursor: not-allowed;
  }
`;

const WordCount = styled.div`
  font-size: 0.9rem;
  color: #666;
  margin-top: 5px;
`;

const CreateStory = () => {
  const navigate = useNavigate();
  const { isAuthenticated } = useAuth();
  
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    genre: 'fiction',
    language: 'english',
    isPublic: true,
    coverImage: null
  });
  
  const [chapters, setChapters] = useState([
    { title: 'Chapter 1', content: '' }
  ]);
  
  const [loading, setLoading] = useState(false);
  const [previewChapter, setPreviewChapter] = useState(null);

  const genres = [
    'fiction', 'non-fiction', 'romance', 'mystery', 'thriller', 
    'fantasy', 'sci-fi', 'horror', 'adventure', 'drama', 'comedy'
  ];

  const languages = ['english', 'spanish', 'french', 'german', 'italian', 'portuguese'];

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleCoverImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      if (file.size > 5 * 1024 * 1024) { // 5MB limit
        toast.error('Cover image must be less than 5MB');
        return;
      }
      
      const reader = new FileReader();
      reader.onload = (e) => {
        setFormData({
          ...formData,
          coverImage: e.target.result
        });
      };
      reader.readAsDataURL(file);
    }
  };

  const handleChapterChange = (index, field, value) => {
    const updatedChapters = [...chapters];
    updatedChapters[index] = {
      ...updatedChapters[index],
      [field]: value
    };
    setChapters(updatedChapters);
  };

  const addChapter = () => {
    setChapters([
      ...chapters,
      { title: `Chapter ${chapters.length + 1}`, content: '' }
    ]);
  };

  const removeChapter = (index) => {
    if (chapters.length > 1) {
      const updatedChapters = chapters.filter((_, i) => i !== index);
      setChapters(updatedChapters);
    } else {
      toast.error('Story must have at least one chapter');
    }
  };

  const getWordCount = (text) => {
    return text.trim().split(/\s+/).filter(word => word.length > 0).length;
  };

  const validateForm = () => {
    if (!formData.title.trim()) {
      toast.error('Please enter a story title');
      return false;
    }
    
    if (!formData.description.trim()) {
      toast.error('Please enter a story description');
      return false;
    }
    
    for (let i = 0; i < chapters.length; i++) {
      if (!chapters[i].title.trim()) {
        toast.error(`Please enter a title for Chapter ${i + 1}`);
        return false;
      }
      
      if (!chapters[i].content.trim()) {
        toast.error(`Please enter content for Chapter ${i + 1}`);
        return false;
      }
    }
    
    return true;
  };

  const handleSubmit = async (isPublished = false) => {
    if (!validateForm()) return;
    
    setLoading(true);
    
    try {
      const storyData = {
        ...formData,
        chapters: chapters.map(chapter => ({
          ...chapter,
          wordCount: getWordCount(chapter.content)
        })),
        status: isPublished ? 'published' : 'draft'
      };
      
      const response = await axios.post('/api/stories', storyData, {
        headers: { 'x-auth-token': localStorage.getItem('token') }
      });
      
      toast.success(isPublished ? 'Story published successfully!' : 'Story saved as draft!');
      navigate(`/story/${response.data._id}`);
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to save story');
    } finally {
      setLoading(false);
    }
  };

  if (!isAuthenticated) {
    navigate('/login');
    return null;
  }

  if (loading) return <LoadingSpinner />;

  return (
    <CreateStoryContainer>
      <Form>
        {/* Basic Information */}
        <Section>
          <SectionTitle>📖 Story Information</SectionTitle>
          
          <FormGroup>
            <Label>Title *</Label>
            <Input
              type="text"
              name="title"
              value={formData.title}
              onChange={handleInputChange}
              placeholder="Enter your story title"
              maxLength={100}
            />
          </FormGroup>
          
          <FormGroup>
            <Label>Description *</Label>
            <Textarea
              name="description"
              value={formData.description}
              onChange={handleInputChange}
              placeholder="Write a brief description of your story..."
              maxLength={500}
            />
            <WordCount>{formData.description.length}/500 characters</WordCount>
          </FormGroup>
          
          <FormGroup>
            <Label>Genre</Label>
            <Select name="genre" value={formData.genre} onChange={handleInputChange}>
              {genres.map(genre => (
                <option key={genre} value={genre}>
                  {genre.charAt(0).toUpperCase() + genre.slice(1)}
                </option>
              ))}
            </Select>
          </FormGroup>
          
          <FormGroup>
            <Label>Language</Label>
            <Select name="language" value={formData.language} onChange={handleInputChange}>
              {languages.map(lang => (
                <option key={lang} value={lang}>
                  {lang.charAt(0).toUpperCase() + lang.slice(1)}
                </option>
              ))}
            </Select>
          </FormGroup>
          
          <FormGroup>
            <Label>
              <input
                type="checkbox"
                name="isPublic"
                checked={formData.isPublic}
                onChange={(e) => setFormData({...formData, isPublic: e.target.checked})}
              />
              Make story public
            </Label>
          </FormGroup>
        </Section>

        {/* Cover Image */}
        <Section>
          <SectionTitle>🖼️ Cover Image</SectionTitle>
          
          <CoverImageSection>
            <CoverPreview onClick={() => document.getElementById('coverInput').click()}>
              {formData.coverImage ? (
                <img src={formData.coverImage} alt="Cover preview" />
              ) : (
                <div>
                  <FaUpload size={40} color="#ccc" />
                  <p>Click to upload cover</p>
                </div>
              )}
            </CoverPreview>
            
            <CoverUploadInfo>
              <h4>Cover Image Guidelines:</h4>
              <ul>
                <li>Recommended size: 300x400 pixels</li>
                <li>Maximum file size: 5MB</li>
                <li>Supported formats: JPG, PNG, GIF</li>
                <li>Choose an image that represents your story well</li>
              </ul>
            </CoverUploadInfo>
          </CoverImageSection>
          
          <input
            id="coverInput"
            type="file"
            accept="image/*"
            onChange={handleCoverImageChange}
            style={{ display: 'none' }}
          />
        </Section>

        {/* Chapters */}
        <Section>
          <SectionTitle>📝 Chapters</SectionTitle>
          
          <ChaptersSection>
            {chapters.map((chapter, index) => (
              <ChapterItem key={index}>
                <ChapterHeader>
                  <ChapterTitle>{chapter.title}</ChapterTitle>
                  <ChapterActions>
                    <ActionButton
                      className="preview"
                      onClick={() => setPreviewChapter(index)}
                    >
                      <FaEye />
                      Preview
                    </ActionButton>
                    {chapters.length > 1 && (
                      <ActionButton
                        className="delete"
                        onClick={() => removeChapter(index)}
                      >
                        <FaTrash />
                        Delete
                      </ActionButton>
                    )}
                  </ChapterActions>
                </ChapterHeader>
                
                <FormGroup>
                  <Label>Chapter Title *</Label>
                  <Input
                    type="text"
                    value={chapter.title}
                    onChange={(e) => handleChapterChange(index, 'title', e.target.value)}
                    placeholder="Enter chapter title"
                  />
                </FormGroup>
                
                <FormGroup>
                  <Label>Content *</Label>
                  <Textarea
                    value={chapter.content}
                    onChange={(e) => handleChapterChange(index, 'content', e.target.value)}
                    placeholder="Write your chapter content here..."
                    rows={10}
                  />
                  <WordCount>{getWordCount(chapter.content)} words</WordCount>
                </FormGroup>
              </ChapterItem>
            ))}
            
            <AddChapterButton onClick={addChapter}>
              <FaPlus />
              Add New Chapter
            </AddChapterButton>
          </ChaptersSection>
        </Section>

        {/* Form Actions */}
        <FormActions>
          <SubmitButton
            type="button"
            className="save"
            onClick={() => handleSubmit(false)}
            disabled={loading}
          >
            <FaSave />
            Save as Draft
          </SubmitButton>
          
          <SubmitButton
            type="button"
            className="publish"
            onClick={() => handleSubmit(true)}
            disabled={loading}
          >
            <FaEye />
            Publish Story
          </SubmitButton>
        </FormActions>
      </Form>

      {/* Chapter Preview Modal */}
      {previewChapter !== null && (
        <div style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: 'rgba(0,0,0,0.8)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 1000
        }}>
          <div style={{
            background: 'white',
            padding: '30px',
            borderRadius: '12px',
            maxWidth: '800px',
            maxHeight: '80vh',
            overflow: 'auto',
            position: 'relative'
          }}>
            <button
              onClick={() => setPreviewChapter(null)}
              style={{
                position: 'absolute',
                top: '10px',
                right: '10px',
                background: 'none',
                border: 'none',
                fontSize: '24px',
                cursor: 'pointer'
              }}
            >
              ×
            </button>
            
            <h2>{chapters[previewChapter].title}</h2>
            <div style={{ whiteSpace: 'pre-wrap', lineHeight: '1.6' }}>
              {chapters[previewChapter].content}
            </div>
          </div>
        </div>
      )}
    </CreateStoryContainer>
  );
};

export default CreateStory; 