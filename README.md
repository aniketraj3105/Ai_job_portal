# AI Job Portal

An intelligent job portal application that uses AI-powered skill matching to connect job seekers with relevant positions.

## Features

✨ **AI-Powered Skill Matching** - Intelligent algorithms match your skills with job positions
🔐 **User Authentication** - Secure registration and login system
💼 **Job Dashboard** - Browse and apply to jobs that match your profile
📊 **Skill Recommendation** - AI-based job recommendations based on your expertise
🎨 **Modern UI** - Beautiful responsive interface with gradient designs
📱 **Mobile Friendly** - Works seamlessly on desktop and mobile devices

## Tech Stack

### Frontend
- **React** - UI library
- **axios** - HTTP client for API communication
- **CSS3** - Styling with gradients and animations

### Backend
- **Flask** - Python web framework
- **SQLite** - Database
- **scikit-learn** - Machine learning for skill matching
- **Flask-CORS** - Cross-origin resource sharing

## Project Structure

```
AI-Job-Portal/
├── frontend/                 # React frontend application
│   ├── public/              # Static assets
│   ├── src/
│   │   ├── components/      # React components
│   │   │   ├── Home.js
│   │   │   ├── Login.js
│   │   │   ├── Register.js
│   │   │   └── Dashboard.js
│   │   ├── App.js          # Main app component
│   │   ├── index.js        # React entry point
│   │   └── styles.css      # Global styles
│   └── package.json        # Frontend dependencies
│
├── backend/                 # Flask backend API
│   ├── app.py              # Main Flask application
│   ├── database.py         # Database initialization
│   ├── ml_recommendation.py # AI recommendation engine
│   ├── resume_parser.py    # Resume parsing
│   ├── skill_match.py      # Skill matching algorithm
│   ├── requirements.txt    # Python dependencies
│   └── venv/               # Python virtual environment
│
└── docker-compose.yml      # Docker configuration
```

## Installation & Setup

### Prerequisites
- Python 3.8+
- Node.js 14+
- Git

### Backend Setup

1. Navigate to the backend directory:
```bash
cd backend
```

2. Create a virtual environment:
```bash
python -m venv venv
```

3. Activate the virtual environment:
```bash
# Windows
venv\Scripts\activate

# macOS/Linux
source venv/bin/activate
```

4. Install dependencies:
```bash
pip install -r requirements.txt
```

5. Initialize the database:
```bash
python database.py
```

6. (Optional) Seed sample jobs:
```bash
python seed_jobs.py
```

7. Start the Flask server:
```bash
python app.py
```

The backend will run on `http://localhost:5000`

### Frontend Setup

1. Navigate to the frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm start
```

The frontend will run on `http://localhost:3000`

## Usage

### For Job Seekers

1. **Register an Account**
   - Go to the Register page
   - Enter your name, email, password, and skills
   - Click "Create Account"

2. **Login to Dashboard**
   - Enter your email and password
   - View all available job positions
   - Browse jobs matching your skills

3. **Apply to Jobs**
   - Click "Apply Now" on any job card
   - Track your applications in the dashboard
   - View application count and available jobs

### Demo Credentials

For testing purposes, you can use:
- **Email**: test@email.com
- **Password**: password123

## API Endpoints

### Authentication
- `POST /register` - Register a new user
- `POST /login` - Login user

### Jobs
- `GET /jobs` - Get all available jobs
- `GET /jobs/<id>` - Get specific job details

### Applications
- `POST /apply` - Apply to a job

## Features in Development

- Resume parsing and analysis
- Advanced ML-based job recommendations
- Email notifications for job matches
- User profile management
- Application tracking
- Interview scheduling

## Database Schema

### Users Table
```sql
id (INTEGER PRIMARY KEY)
name (TEXT)
email (TEXT)
password (TEXT)
skills (TEXT)
```

### Jobs Table
```sql
id (INTEGER PRIMARY KEY)
title (TEXT)
company (TEXT)
skills (TEXT)
description (TEXT)
```

### Applications Table
```sql
id (INTEGER PRIMARY KEY)
user_id (INTEGER)
job_id (INTEGER)
```

## Configuration

### Backend Configuration

Update `app.py` to change:
- Flask host/port
- CORS settings
- Database location
- Debug mode

### Frontend Configuration

Update component files to change:
- API base URL (currently `http://localhost:5000`)
- Styling and themes
- UI components behavior

## Security Notes

⚠️ **Development Only** - This application is configured for development. For production:
- Enable HTTPS
- Use environment variables for sensitive data
- Implement password hashing
- Add rate limiting
- Enable CSRF protection
- Use session management

## Troubleshooting

### Backend Issues

**Port Already in Use**
```bash
# Windows - Kill process on port 5000
netstat -ano | findstr :5000
taskkill /PID <PID> /F

# Linux/macOS
lsof -i :5000
kill -9 <PID>
```

**Database Errors**
```bash
# Reinitialize database
python database.py
```

**Missing Dependencies**
```bash
# Reinstall all requirements
pip install -r requirements.txt --force-reinstall
```

### Frontend Issues

**Port Already in Use**
```bash
npm start -- --port 3001
```

**Module Not Found**
```bash
# Clear node modules and reinstall
rm -rf node_modules package-lock.json
npm install
```

## Performance Optimization

- Uses SQLite for lightweight data storage
- React component memoization
- Optimized job matching algorithm
- CSS animations for smooth UI

## Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License - see the LICENSE file for details.

## Support

For issues, questions, or suggestions:
- Open an issue on GitHub
- Contact the development team
- Check the documentation

## Acknowledgments

- Flask framework documentation
- React documentation
- scikit-learn machine learning library
- All contributors and users

---

**Last Updated**: March 8, 2026
**Version**: 1.0.0
**Status**: Active Development
