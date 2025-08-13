# Wattpad Clone - Social Storytelling Platform

A full-stack social storytelling platform built with the MERN stack (MongoDB, Express.js, React.js, Node.js) that allows users to write, share, and discover stories.

## 🚀 Features

### Core Features
- **User Authentication**: Register, login, and secure JWT-based authentication
- **Story Creation**: Write and publish stories with multiple chapters
- **Story Discovery**: Browse stories by genre, search functionality
- **Social Features**: Follow/unfollow users, like stories, add comments
- **User Profiles**: View user profiles with stories, followers, and following lists
- **Responsive Design**: Mobile-friendly interface

### Story Management
- Create stories with multiple chapters
- Upload cover images
- Set story visibility (public/private)
- Draft and publish functionality
- Word count tracking
- Genre categorization

### User Interaction
- Like and unlike stories
- Add comments to stories
- Follow/unfollow other users
- View user statistics
- Share stories

## 🛠️ Tech Stack

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **MongoDB** - Database
- **Mongoose** - ODM for MongoDB
- **JWT** - Authentication
- **bcryptjs** - Password hashing
- **express-validator** - Input validation
- **cors** - Cross-origin resource sharing

### Frontend
- **React.js** - UI library
- **React Router DOM** - Client-side routing
- **Styled Components** - CSS-in-JS styling
- **Axios** - HTTP client
- **React Icons** - Icon library
- **React Toastify** - Notifications
- **Framer Motion** - Animations (ready for implementation)

## 📁 Project Structure

```
wattpad-clone/
├── server.js                 # Express server entry point
├── models/                   # Mongoose models
│   ├── User.js              # User schema
│   └── Story.js             # Story schema
├── routes/                   # API routes
│   ├── auth.js              # Authentication routes
│   ├── stories.js           # Story management routes
│   └── users.js             # User management routes
├── middleware/               # Custom middleware
│   └── auth.js              # JWT authentication middleware
├── client/                   # React frontend
│   ├── public/
│   │   └── index.html       # Main HTML file
│   ├── src/
│   │   ├── components/      # React components
│   │   │   ├── auth/        # Authentication components
│   │   │   ├── stories/     # Story-related components
│   │   │   └── routing/     # Routing components
│   │   ├── context/         # React context
│   │   │   └── AuthContext.js
│   │   ├── App.js           # Main App component
│   │   ├── index.js         # React entry point
│   │   └── index.css        # Global styles
│   └── package.json         # Frontend dependencies
└── package.json             # Backend dependencies
```

## 🚀 Getting Started

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (local or MongoDB Atlas)
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd wattpad-clone
   ```

2. **Install backend dependencies**
   ```bash
   npm install
   ```

3. **Install frontend dependencies**
   ```bash
   cd client
   npm install
   cd ..
   ```

4. **Environment Setup**
   Create a `.env` file in the root directory:
   ```env
   MONGODB_URI=mongodb://localhost:27017/wattpad-clone
   JWT_SECRET=your_jwt_secret_key_here
   PORT=5000
   ```

5. **Start the development servers**

   **Option 1: Run both servers separately**
   ```bash
   # Terminal 1 - Backend
   npm run server
   
   # Terminal 2 - Frontend
   cd client
   npm start
   ```

   **Option 2: Run both servers with concurrently**
   ```bash
   npm run dev
   ```

6. **Access the application**
   - Frontend: http://localhost:3000
   - Backend API: http://localhost:5000

## 📚 API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/user` - Get current user (protected)

### Stories
- `GET /api/stories` - Get all public stories
- `GET /api/stories/:id` - Get story by ID
- `POST /api/stories` - Create new story (protected)
- `PUT /api/stories/:id` - Update story (protected)
- `DELETE /api/stories/:id` - Delete story (protected)
- `POST /api/stories/:id/like` - Like/unlike story (protected)
- `POST /api/stories/:id/comment` - Add comment (protected)

### Users
- `GET /api/users/:id` - Get user by ID
- `PUT /api/users/profile` - Update profile (protected)
- `POST /api/users/follow/:id` - Follow/unfollow user (protected)
- `GET /api/users/:id/stories` - Get user's stories
- `GET /api/users/:id/followers` - Get user's followers
- `GET /api/users/:id/following` - Get user's following

## 🎨 Key Components

### Frontend Components
- **Header** - Navigation with search and auth buttons
- **LandingPage** - Homepage with genre filters and story grid
- **StoryCard** - Reusable story display component
- **StoryDetail** - Full story view with chapters and comments
- **CreateStory** - Story creation form with chapter management
- **Profile** - User profile with stories and social features
- **Login/Register** - Authentication forms
- **Dashboard** - User dashboard with statistics

### Backend Models
- **User Model** - User data with authentication and social features
- **Story Model** - Story data with chapters, comments, and metadata

## 🔧 Available Scripts

### Backend
- `npm start` - Start production server
- `npm run server` - Start development server with nodemon
- `npm run dev` - Start both frontend and backend

### Frontend
- `npm start` - Start React development server
- `npm run build` - Build for production
- `npm test` - Run tests
- `npm run eject` - Eject from Create React App

## 🌟 Features in Detail

### Story Creation
- Multi-chapter support
- Rich text editor
- Cover image upload
- Genre categorization
- Draft/publish workflow
- Word count tracking

### Social Features
- User following system
- Story likes and comments
- User profiles with statistics
- Activity tracking

### Search and Discovery
- Genre-based filtering
- Search by title/author
- Trending stories
- User recommendations

## 🔒 Security Features

- JWT-based authentication
- Password hashing with bcrypt
- Input validation and sanitization
- Protected routes
- CORS configuration
- Environment variable management

## 📱 Responsive Design

The application is fully responsive and works on:
- Desktop computers
- Tablets
- Mobile phones

## 🚀 Deployment

### Backend Deployment (Heroku)
1. Create a Heroku app
2. Set environment variables
3. Deploy using Git

### Frontend Deployment (Netlify/Vercel)
1. Build the React app: `npm run build`
2. Deploy the `build` folder

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License.

## 🙏 Acknowledgments

- Inspired by Wattpad
- Built with modern web technologies
- Open source community contributions

## 📞 Support

For support and questions, please open an issue in the repository.

---

**Happy Storytelling! 📚✨** 