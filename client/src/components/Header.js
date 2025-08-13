import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { FaSearch, FaUser, FaSignOutAlt, FaPlus, FaBook } from 'react-icons/fa';
import styled from 'styled-components';

const HeaderContainer = styled.header`
  background: transparent;
  position: sticky;
  top: 0;
  z-index: 1000;
  padding: 20px 0;
`;

const HeaderContent = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 20px;
  display: flex;
  align-items: center;
  justify-content: space-between;
`;

const Logo = styled(Link)`
  display: flex;
  align-items: center;
  gap: 8px;
  text-decoration: none;
  font-size: 28px;
  font-weight: 700;
  background: linear-gradient(135deg, #8b5cf6 0%, #3b82f6 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  
  &:hover {
    opacity: 0.8;
  }
`;

const LogoIcon = styled(FaBook)`
  color: #8b5cf6;
  font-size: 32px;
`;

const Navigation = styled.nav`
  display: flex;
  align-items: center;
  gap: 40px;
`;

const NavLink = styled(Link)`
  text-decoration: none;
  color: #374151;
  font-weight: 500;
  font-size: 16px;
  transition: color 0.2s ease;
  
  &:hover {
    color: #8b5cf6;
  }
`;

const SearchContainer = styled.div`
  flex: 1;
  max-width: 400px;
  margin: 0 40px;
  position: relative;
`;

const SearchInput = styled.input`
  width: 100%;
  padding: 12px 16px 12px 45px;
  border: 1px solid #e2e8f0;
  border-radius: 25px;
  font-size: 14px;
  background: rgba(255, 255, 255, 0.9);
  backdrop-filter: blur(10px);
  transition: all 0.2s ease;
  
  &:focus {
    outline: none;
    border-color: #8b5cf6;
    background: white;
    box-shadow: 0 0 0 3px rgba(139, 92, 246, 0.1);
  }
`;

const SearchIcon = styled(FaSearch)`
  position: absolute;
  left: 16px;
  top: 50%;
  transform: translateY(-50%);
  color: #64748b;
  font-size: 16px;
`;

const AuthButtons = styled.div`
  display: flex;
  align-items: center;
  gap: 16px;
`;

const Button = styled(Link)`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 12px 24px;
  border: none;
  border-radius: 8px;
  font-size: 14px;
  font-weight: 600;
  text-decoration: none;
  cursor: pointer;
  transition: all 0.2s ease;
  gap: 8px;
  
  &.btn-primary {
    background: linear-gradient(135deg, #8b5cf6 0%, #3b82f6 100%);
    color: white;
    
    &:hover {
      transform: translateY(-2px);
      box-shadow: 0 8px 25px rgba(139, 92, 246, 0.3);
    }
  }
  
  &.btn-outline {
    background-color: rgba(255, 255, 255, 0.9);
    color: #374151;
    border: 1px solid #e2e8f0;
    backdrop-filter: blur(10px);
    
    &:hover {
      background-color: white;
      border-color: #8b5cf6;
      color: #8b5cf6;
    }
  }
`;

const UserMenu = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
`;

const UserButton = styled.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 10px 20px;
  border: none;
  border-radius: 8px;
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.2s ease;
  gap: 8px;
  background-color: rgba(255, 255, 255, 0.9);
  color: #475569;
  backdrop-filter: blur(10px);
  
  &:hover {
    background-color: white;
  }
`;

const LogoutButton = styled.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 10px 20px;
  border: none;
  border-radius: 8px;
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.2s ease;
  gap: 8px;
  background-color: #ef4444;
  color: white;
  
  &:hover {
    background-color: #dc2626;
  }
`;

const Header = () => {
  const { isAuthenticated, user, logout } = useAuth();
  const [searchQuery, setSearchQuery] = useState('');
  const navigate = useNavigate();

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/?search=${encodeURIComponent(searchQuery.trim())}`);
    }
  };

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <HeaderContainer>
      <HeaderContent>
        <Logo to="/">
          <LogoIcon />
          Versify
        </Logo>
        
        <Navigation>
          <NavLink to="/discover">Discover</NavLink>
          <NavLink to="/genres">Genres</NavLink>
          <NavLink to="/community">Community</NavLink>
          <NavLink to="/writers-hub">Writers' Hub</NavLink>
        </Navigation>
        
        <SearchContainer>
          <form onSubmit={handleSearch}>
            <SearchIcon />
            <SearchInput
              type="text"
              placeholder="Search stories, authors, or genres..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </form>
        </SearchContainer>
        
        {isAuthenticated ? (
          <UserMenu>
            <Button to="/create-story" className="btn-primary">
              <FaPlus />
              Write
            </Button>
            <Button to="/dashboard" className="btn-outline">
              <FaUser />
              Dashboard
            </Button>
            <LogoutButton onClick={handleLogout}>
              <FaSignOutAlt />
              Logout
            </LogoutButton>
          </UserMenu>
        ) : (
          <AuthButtons>
            <Button to="/login" className="btn-outline">
              Sign In
            </Button>
            <Button to="/register" className="btn-primary">
              Get Started
            </Button>
          </AuthButtons>
        )}
      </HeaderContent>
    </HeaderContainer>
  );
};

export default Header; 