# Notes API

A comprehensive REST API for managing notes built with Node.js, Express, TypeScript, and MongoDB. This project demonstrates professional backend development practices including validation, error handling, pagination, and search functionality.

## 🚀 Features

### Core Requirements (All Implemented)
- ✅ **Node.js with Express**: Modern web framework
- ✅ **TypeScript**: Full type safety and IntelliSense support
- ✅ **RESTful Endpoints**: Complete CRUD operations for notes
- ✅ **Data Validation**: Comprehensive input sanitization and validation
- ✅ **Error Handling**: Proper HTTP status codes (200, 201, 400, 404, 500)
- ✅ **JSON Responses**: Consistent response format with meaningful error messages

### Bonus Features (All Implemented)
- ✅ **Pagination**: `page`, `limit`, metadata (`total`, `totalPages`, `hasNext`, `hasPrev`)
- ✅ **Keyword Search**: Full-text search across title and content with case-insensitive regex
- ✅ **Centralized Async Error Handling**: Prevents crashes and ensures consistent responses

### Additional Features
- ✅ **MongoDB Integration**: Persistent data storage with Mongoose ODM
- ✅ **Security**: CORS, input validation
- ✅ **Database Indexing**: Text indexes on title and content for optimized search
- ✅ **Graceful Shutdown**: Proper connection cleanup on process termination

## 📋 Requirements

- Node.js 16+
- npm or yarn
- MongoDB (local installation or MongoDB Atlas)

## 🛠️ Installation

```bash
# Clone the repository
git clone <repository-url>
cd notes-api

# Install dependencies
npm install

# Copy environment variables
cp .env.example .env

# Edit .env with your MongoDB connection string (default: mongodb://localhost:27017/notes-api)
# MONGODB_URI=mongodb://localhost:27017/notes-api

# Make sure MongoDB is running
# For local MongoDB (macOS): brew services start mongodb-community
# For local MongoDB (Linux): sudo systemctl start mongod
# Or use MongoDB Atlas (cloud): https://www.mongodb.com/cloud/atlas

# Run in development mode
npm run dev

# Build for production
npm run build
npm start
```

## 🏗️ Project Structure

```
notes-api/
├── src/
│   ├── config/             # Database configuration
│   │   └── database.ts
│   ├── controllers/        # Request handlers and business logic
│   │   └── notesController.ts
│   ├── middleware/         # Custom middleware
│   │   ├── validation.ts
│   │   └── errorHandler.ts
│   ├── models/             # Mongoose schemas and data models
│   │   └── Note.ts
│   ├── routes/             # API routes
│   │   └── notes.ts
│   ├── types/              # TypeScript type definitions
│   │   └── index.ts
│   ├── utils/              # Utility functions
│   │   └── pagination.ts
│   └── server.ts           # Express server configuration
├── .env.example            # Environment variables template
├── .env                    # Environment variables (gitignored)
├── package.json
├── tsconfig.json
└── README.md
```

## 🔗 API Endpoints

### Notes Management

| Method | Endpoint | Description | Query Parameters |
|--------|----------|-------------|------------------|
| GET | `/api/notes` | Get all notes (with pagination and search) | `page`, `limit`, `search` |
| GET | `/api/notes/:id` | Get a specific note by ID | - |
| POST | `/api/notes` | Create a new note | - |
| PUT | `/api/notes/:id` | Update an existing note | - |
| DELETE | `/api/notes/:id` | Delete a note | - |

### Query Parameters

- **page** (number): Page number for pagination (default: 1)
- **limit** (number): Number of items per page (1-100, default: 10)
- **search** (string): Search term for filtering notes (searches title and content, case-insensitive)

## 📝 Request/Response Examples

### Get All Notes
```http
GET /api/notes?page=1&limit=10&search=API

Response:
{
  "success": true,
  "message": "Notes retrieved successfully",
  "data": [...],
  "pagination": {
    "page": 1,
    "limit": 10,
    "total": 25,
    "totalPages": 3,
    "hasNext": true,
    "hasPrev": false
  }
}
```

### Create Note
```http
POST /api/notes
Content-Type: application/json

{
  "title": "My New Note",
  "content": "This is the content of my note"
}

Response (201 Created):
{
  "success": true,
  "message": "Note created successfully",
  "data": {
    "id": "6768a4c9e7b1d8f9c2a3d4e5",
    "title": "My New Note",
    "content": "This is the content of my note",
    "createdAt": "2025-12-24T06:15:41.112Z",
    "updatedAt": "2025-12-24T06:15:41.112Z"
  }
}
```

### Update Note
```http
PUT /api/notes/abc123
Content-Type: application/json

{
  "title": "Updated Title"
}

Response:
{
  "success": true,
  "message": "Note updated successfully",
  "data": {...}
}
```

### Error Response
```http
GET /api/notes/invalid-id

Response (404 Not Found):
{
  "success": false,
  "message": "Note not found",
  "error": "Error: Note not found..."
}
```

### Validation Error Response
```http
POST /api/notes
Content-Type: application/json

{
  "title": "",
  "content": ""
}

Response (400 Bad Request):
{
  "success": false,
  "message": "Validation failed",
  "errors": [
    {
      "field": "title",
      "message": "Title is required and must be a string"
    },
    {
      "field": "content",
      "message": "Content is required and must be a string"
    }
  ]
}
```

## 🧪 Data Models

### Mongoose Schema (Note.ts)
```typescript
{
  title: {
    type: String,
    required: true,
    trim: true,
    maxlength: 200,
    minlength: 1
  },
  content: {
    type: String,
    required: true,
    trim: true,
    maxlength: 10000,
    minlength: 1
  },
  timestamps: true  // Automatically manages createdAt and updatedAt
}
```

**Features:**
- MongoDB ObjectId as primary key (converted to `id` in JSON responses)
- Automatic timestamp management
- Text index on title and content for search
- Custom JSON transform to expose `id` instead of `_id`

### TypeScript Interfaces

**CreateNoteInput:**
```typescript
interface CreateNoteInput {
  title: string;    // Required, trimmed, max 200 characters
  content: string;  // Required, trimmed, max 10,000 characters
}
```

**UpdateNoteInput:**
```typescript
interface UpdateNoteInput {
  title?: string;   // Optional, trimmed, max 200 characters
  content?: string; // Optional, trimmed, max 10,000 characters
}
```

**ApiResponse<T>:**
```typescript
interface ApiResponse<T> {
  success: boolean;
  message: string;
  data?: T;
  error?: string;
  pagination?: PaginationMetadata;
}
```

## 🛡️ Validation Rules

- **Title**: Required for creation, optional for updates, trimmed, max 200 characters
- **Content**: Required for creation, optional for updates, trimmed, max 10,000 characters
- **Page**: Positive integer for pagination
- **Limit**: Integer between 1-100 for pagination
- **Search**: String, max 100 characters
- **Note ID**: Valid string identifier

## 🔄 Error Handling

The API uses centralized async error handling with proper HTTP status codes:

- **200 OK**: Successful GET, PUT, DELETE operations
- **201 Created**: Successful POST operation
- **400 Bad Request**: Validation errors or malformed input
- **404 Not Found**: Resource not found
- **500 Internal Server Error**: Unexpected server errors

**Error Response Format:**
```json
{
  "success": false,
  "message": "Error description",
  "error": "Detailed error message (in development mode)"
}
```

## 🚦 Development

### Available Scripts
```bash
npm run dev      # Start development server with auto-reload
npm run build    # Compile TypeScript to JavaScript
npm start        # Start production server
npm run clean    # Remove build artifacts
```

### Environment Variables
```bash
PORT=3000                      # Server port (default: 3000)
NODE_ENV=development           # Environment (development/production/test)
MONGODB_URI=mongodb://localhost:27017/notes-api  # MongoDB connection string
```

## 🎯 Implementation Details

### Architecture Pattern
The API follows a **layered architecture pattern**:

1. **Routes** ([src/routes/notes.ts](src/routes/notes.ts)): Define API endpoints and bind validation middleware
2. **Controllers** ([src/controllers/notesController.ts](src/controllers/notesController.ts)): Handle business logic and request/response processing
3. **Models** ([src/models/Note.ts](src/models/Note.ts)): Mongoose schema and database operations
4. **Middleware** ([src/middleware/](src/middleware/)): Handle cross-cutting concerns (validation, errors)
5. **Database** ([src/config/database.ts](src/config/database.ts)): MongoDB connection management

### Key Design Decisions

1. **MongoDB with Mongoose**: Provides persistent storage with powerful querying capabilities and schema validation
2. **TypeScript**: Ensures type safety and prevents runtime errors through static typing
3. **Centralized Async Error Handling**: The `asyncHandler` wrapper catches all async errors and routes them to error middleware, preventing server crashes
4. **Validation Middleware**: Separates validation concerns from business logic for cleaner code
5. **Pagination**: Implements efficient data retrieval with metadata for better frontend UX
6. **Case-Insensitive Search**: Uses MongoDB regex with `$options: 'i'` for user-friendly search
7. **Text Indexes**: Database-level indexing on title and content fields for optimized search performance

### Request Flow

```
Client Request
    ↓
Express Router (src/routes/notes.ts)
    ↓
Validation Middleware (src/middleware/validation.ts)
    ↓
Controller (src/controllers/notesController.ts)
    ↓
Mongoose Model (src/models/Note.ts)
    ↓
MongoDB Database
    ↓
Response (JSON with consistent format)
```

## 🔮 Future Enhancements

1. **Authentication & Authorization**: JWT-based user authentication and role-based access control
2. **Rate Limiting**: Implement express-rate-limit to prevent API abuse
3. **Caching**: Add Redis cache layer for frequently accessed notes
4. **Testing**: Comprehensive test suite with Jest and Supertest
5. **API Documentation**: OpenAPI/Swagger specification for interactive documentation
6. **Docker Support**: Containerize the application for easy deployment
7. **File Attachments**: Support for uploading and managing note attachments
8. **Real-time Updates**: WebSocket integration for collaborative editing
9. **Advanced Search**: Full-text search with relevance scoring and filtering
10. **Monitoring**: Add health check endpoints and application metrics (Prometheus/Grafana)
11. **CI/CD Pipeline**: GitHub Actions or similar for automated testing and deployment

## 📊 Usage Examples

### Using curl

```bash
# Create a note
curl -X POST http://localhost:3000/api/notes \
  -H "Content-Type: application/json" \
  -d '{"title": "Meeting Notes", "content": "Discuss project timeline"}'

# Get all notes with pagination
curl "http://localhost:3000/api/notes?page=1&limit=5"

# Search notes (case-insensitive)
curl "http://localhost:3000/api/notes?search=project"

# Update a note (partial update supported)
curl -X PUT http://localhost:3000/api/notes/NOTE_ID \
  -H "Content-Type: application/json" \
  -d '{"content": "Updated meeting notes"}'

# Delete a note
curl -X DELETE http://localhost:3000/api/notes/NOTE_ID

# Get a specific note
curl http://localhost:3000/api/notes/NOTE_ID
```

```javascript
// Create a note
const response = await fetch('/api/notes', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    title: 'New Note',
    content: 'Note content'
  })
});
const result = await response.json();
```

### Using Axios

```javascript
import axios from 'axios';

// Create a note
const { data } = await axios.post('http://localhost:3000/api/notes', {
  title: 'New Note',
  content: 'Note content'
});

// Get all notes with pagination
const { data: notes } = await axios.get('http://localhost:3000/api/notes', {
  params: {
    page: 1,
    limit: 10,
    search: 'meeting'
  }
});
```

---

## 📚 Additional Documentation

- **[API_DOCUMENTATION.md](API_DOCUMENTATION.md)** - Detailed API endpoint documentation
- **[VIDEO_PRESENTATION_NOTES.md](VIDEO_PRESENTATION_NOTES.md)** - Complete video presentation guide
- **[TESTING_GUIDE.md](TESTING_GUIDE.md)** - API testing guide with examples
- **[QUICK_REFERENCE.md](QUICK_REFERENCE.md)** - Quick reference for video recording
- **[PRESENTATION_SUMMARY.md](PRESENTATION_SUMMARY.md)** - Presentation summary and checklist

## 📄 License

This project is licensed under the ISC License.

---

**Built with ❤️ using Node.js, Express, TypeScript, and MongoDB**
