# Pet Shelter API and App

A full-stack Pet Shelter Management System built using React, Node.js, Express.js, and Supabase.

## Live Links

- **Frontend:** https://pet-shelter-web-tau.vercel.app
- **Backend:** https://pet-shelter-api-henna.vercel.app
- **Pets API:** https://pet-shelter-api-henna.vercel.app/api/pets
- **Stats API:** https://pet-shelter-api-henna.vercel.app/api/pets/stats
- **GitHub Repository:** https://github.com/Maryam-nasir-projects/pet-shelter

## Technologies Used

- React.js
- Vite
- Node.js
- Express.js
- Supabase
- JavaScript
- CSS

## Features

- View all pets
- Add new pets
- Edit pet details
- Delete pets
- Mark pets as adopted
- Filter pets by species and status
- View pet statistics
- Form validation and error handling

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/pets` | Get all pets |
| GET | `/api/pets/:id` | Get a single pet |
| POST | `/api/pets` | Add a new pet |
| PATCH | `/api/pets/:id` | Update pet details |
| DELETE | `/api/pets/:id` | Delete a pet |
| GET | `/api/pets/stats` | Get pet statistics |

## Installation and Setup

### 1. Clone the Repository

```bash
git clone https://github.com/Maryam-nasir-projects/pet-shelter.git
cd pet-shelter
```

### 2. Setup Backend

```bash
cd backend
npm install
```

Create a `.env` file inside the backend folder:

```env
SUPABASE_URL=your_supabase_url
SUPABASE_KEY=your_supabase_key
FRONTEND_URL=http://localhost:5173
PORT=5000
```

Start the backend:

```bash
npm start
```

### 3. Setup Frontend

Open another terminal:

```bash
cd frontend
npm install
```

Create a `.env` file inside the frontend folder:

```env
VITE_API_URL=http://localhost:5000
```

Start the frontend:

```bash
npm run dev
```

## Deployment

- Frontend deployed using Vercel.
- Backend deployed using Vercel.

## Security

Environment variables are stored in `.env` files and are not committed to the GitHub repository.

## Author

CL-101 Web Technologies Practice Task  
Pet Shelter API and App
:::
