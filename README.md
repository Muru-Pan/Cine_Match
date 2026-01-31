# CineMatch - Movie & TV Show Recommendation Platform

A modern, full-stack web application for discovering and tracking movies and TV shows. Built with React, TypeScript, Node.js, and powered by the OMDb API.

![CineMatch Logo](frontend/public/logo.png)

## ✨ Features

### 🎬 Content Discovery
- **Browse Movies & TV Shows**: Explore extensive catalogs with pagination
- **Animation Section**: Dedicated page for animated content
- **Advanced Search**: Find content by title with real-time results
- **Smart Filters**: Sort by relevance, year, or rating; filter by release year
- **Detailed Information**: View comprehensive details including cast, ratings, plot, and awards

### 👤 User Features
- **Authentication System**: Secure login and signup (mock implementation)
- **User Profiles**: Customizable profiles with avatar support
- **Personal Watchlist**: Save and manage your favorite movies and shows
- **Profile Editing**: Update your name and profile picture

### 🎨 Design
- **Modern UI**: Sleek dark theme with glassmorphism effects
- **Responsive Design**: Optimized for desktop, tablet, and mobile
- **Premium Aesthetics**: Vibrant gradients, smooth animations, and polished interactions
- **Accessibility**: Semantic HTML and keyboard navigation support

## 🚀 Tech Stack

### Frontend
- **React 18** with TypeScript
- **Vite** for blazing-fast development
- **TanStack Query** for data fetching and caching
- **Zustand** for state management
- **React Router** for navigation
- **Tailwind CSS** for styling
- **Lucide React** for icons

### Backend
- **Node.js** with Express
- **TypeScript** for type safety
- **MySQL** for database (optional)
- **OMDb API** integration
- **CORS** enabled for cross-origin requests

## 📦 Installation

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn
- OMDb API Key ([Get one here](http://www.omdbapi.com/apikey.aspx))

### Setup

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/Movie_Info_Recom.git
   cd Movie_Info_Recom
   ```

2. **Backend Setup**
   ```bash
   cd backend
   npm install
   ```

   Create a `.env` file in the `backend` directory:
   ```env
   PORT=5000
   OMDB_API_KEY=your_api_key_here
   DB_HOST=localhost
   DB_USER=root
   DB_PASSWORD=your_password
   DB_NAME=movie_recommendation
   ```

3. **Frontend Setup**
   ```bash
   cd ../frontend
   npm install
   ```

## 🏃 Running the Application

### Development Mode

1. **Start the Backend**
   ```bash
   cd backend
   npm run dev
   ```
   Backend runs on `http://localhost:5000`

2. **Start the Frontend** (in a new terminal)
   ```bash
   cd frontend
   npm run dev
   ```
   Frontend runs on `http://localhost:5173`

3. **Open your browser** and navigate to `http://localhost:5173`

### Production Build

**Frontend:**
```bash
cd frontend
npm run build
npm run preview
```

**Backend:**
```bash
cd backend
npm run build
npm start
```

## 📁 Project Structure

```
Movie_Info_Recom/
├── backend/
│   ├── src/
│   │   ├── routes/          # API route handlers
│   │   ├── services/        # Business logic
│   │   └── server.ts        # Express server setup
│   ├── .env                 # Environment variables (not in git)
│   ├── package.json
│   └── tsconfig.json
├── frontend/
│   ├── public/
│   │   └── logo.png         # App logo
│   ├── src/
│   │   ├── assets/          # Images and static files
│   │   ├── components/      # Reusable React components
│   │   ├── lib/             # API client and utilities
│   │   ├── pages/           # Page components
│   │   ├── store/           # Zustand state stores
│   │   ├── App.tsx          # Main app component
│   │   └── main.tsx         # Entry point
│   ├── index.html
│   ├── package.json
│   ├── tailwind.config.js
│   └── vite.config.ts
└── README.md
```

## 🔑 Environment Variables

### Backend (.env)
```env
PORT=5000
OMDB_API_KEY=your_omdb_api_key
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_db_password
DB_NAME=movie_recommendation
```

## 🎯 Key Features Explained

### Watchlist System
- **Add/Remove**: Toggle button on detail pages
- **Persistent Storage**: Uses localStorage for data persistence
- **Visual Feedback**: Green checkmark when item is saved
- **Profile Integration**: View all saved items on your profile

### Authentication
- **Mock Implementation**: Frontend-only for demonstration
- **Session Persistence**: Uses Zustand with localStorage
- **Protected Routes**: Profile page requires authentication
- **Smart Navigation**: User icon routes to login or profile based on auth state

### Filtering & Sorting
- **Year Filter**: Filter content by release year
- **Sort Options**: Relevance, newest, oldest, highest rated
- **Client-Side**: Fast, responsive filtering without API calls

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📝 License

This project is open source and available under the [MIT License](LICENSE).

## 🙏 Acknowledgments

- **OMDb API** for providing comprehensive movie data
- **Vite** for the amazing development experience
- **TanStack Query** for powerful data synchronization
- **Tailwind CSS** for rapid UI development

## 📧 Contact

For questions or feedback, please open an issue on GitHub.

---

**Made with ❤️ by [Your Name]**
