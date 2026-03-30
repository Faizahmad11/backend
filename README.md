# StaySpace Backend API

Node.js/Express backend for the StaySpace rental accommodation marketplace.

## Setup Instructions

### 1. Install Dependencies

```bash
cd backend
npm install
```

### 2. Configure Environment Variables

Edit the `.env` file with your settings:

```
NODE_ENV=development
MONGODB_URI=mongodb://localhost:27017/stayspace
JWT_SECRET=your_super_secret_jwt_key_here
JWT_EXPIRE=7d

# Email Configuration (Gmail)
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your_email@gmail.com
SMTP_PASS=your_app_password
SUPPORT_EMAIL=support@stayspace.com

FRONTEND_URL=http://localhost:3000
PORT=5000
```

### 3. Start MongoDB

Make sure MongoDB is running on your system:

```bash
# On Windows with MongoDB installed:
mongod
```

Or use MongoDB Atlas cloud service by updating `MONGODB_URI` in `.env`.

### 4. Start the Backend Server

```bash
npm start
# or for development with auto-reload:
npm run dev
```

Server will run at: `http://localhost:5000`

## API Endpoints

### Authentication
- **POST** `/api/signup` - Register new user
- **POST** `/api/login` - Login user
- **POST** `/api/social-login` - Google/Facebook login

### Listings
- **POST** `/api/listing` - Create new listing (requires auth)
- **GET** `/api/listing` - Get all listings
- **GET** `/api/listing/user/:userId` - Get user's listings (requires auth)
- **DELETE** `/api/listing/:id` - Delete listing (requires auth)

### Email
- **POST** `/api/send-email` - Send support email

### Health Check
- **GET** `/api/health` - Check server status

## Project Structure

```
backend/
├── config/db.js              - MongoDB connection
├── models/
│   ├── User.js              - User schema
│   └── Listing.js           - Listing schema
├── controllers/
│   ├── authController.js    - Authentication logic
│   ├── listingController.js - Listing CRUD logic
│   └── emailController.js   - Email sending logic
├── routes/
│   ├── auth.js              - Auth routes
│   ├── listings.js          - Listing routes
│   └── email.js             - Email routes
├── middleware/
│   ├── auth.js              - JWT verification
│   └── errorHandler.js      - Error handling
├── utils/
│   ├── validators.js        - Input validation
│   └── fileUpload.js        - File upload config
├── public/uploads/          - Uploaded property images
├── server.js                - Main Express server
├── package.json
├── .env                     - Environment variables
└── .gitignore
```

## Authentication Flow

1. User signs up or logs in
2. Backend validates credentials and returns JWT token
3. Frontend stores token in localStorage
4. Frontend includes token when making protected requests
5. Backend verifies token and processes request

## Database Models

### User
```javascript
{
  _id: ObjectId,
  name: String,
  email: String (unique),
  username: String,
  password: String (hashed),
  phone: String,
  role: 'landlord' | 'tenant',
  createdAt: Date,
  updatedAt: Date
}
```

### Listing
```javascript
{
  _id: ObjectId,
  title: String,
  price: Number,
  city: String,
  town: String,
  location: String,
  image: String (URL path),
  userId: ObjectId (reference to User),
  createdAt: Date,
  updatedAt: Date
}
```

## Testing Endpoints with Curl

### Signup
```bash
curl -X POST http://localhost:5000/api/signup \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John Doe",
    "email": "john@example.com",
    "username": "johndoe",
    "password": "password123",
    "phone": "9999999999",
    "role": "tenant"
  }'
```

### Login
```bash
curl -X POST http://localhost:5000/api/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "john@example.com",
    "password": "password123"
  }'
```

### Get All Listings
```bash
curl http://localhost:5000/api/listing
```

### Create Listing (requires token)
```bash
curl -X POST http://localhost:5000/api/listing \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Modern 2BHK Apartment",
    "price": 15000,
    "city": "Mumbai",
    "town": "Bandra",
    "location": "Bandra West",
    "image": "http://localhost:5000/uploads/image.jpg",
    "userId": "USER_ID_HERE"
  }'
```

## Troubleshooting

### MongoDB Connection Error
- Ensure MongoDB is running: `mongod`
- Check `MONGODB_URI` in `.env` is correct
- For MongoDB Atlas, ensure whitelist includes your IP

### Email Not Sending
- Enable "Less secure app access" in Gmail settings
- Or use an app-specific password for Gmail
- Check `SMTP_USER` and `SMTP_PASS` in `.env`

### CORS Errors
- Ensure `FRONTEND_URL` in `.env` matches frontend origin (default: http://localhost:3000)
- Check CORS middleware is configured correctly

## Security Notes

- Passwords are hashed with bcryptjs
- JWT tokens expire in 7 days
- Images stored in `/public/uploads/`
- Environment variables should never be committed
- `.gitignore` prevents uploading sensitive files

## Next Steps

1. Test all endpoints with Postman or curl
2. Verify database operations in MongoDB
3. Test frontend integration
4. Deploy backend to production server
5. Update production environment variables

