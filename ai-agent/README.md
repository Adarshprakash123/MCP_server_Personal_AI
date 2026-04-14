# 🚀 Personal AI Automation Agent

An automated AI agent that understands natural language and securely maps your requests to real-world actions like sending emails and managing your calendar events.

## 🏗️ Architecture

- **Frontend**: Next.js (App Router), React, Tailwind CSS
- **Backend**: Node.js, Express
- **Database**: MongoDB Atlas
- **AI Backend**: OpenAI API (Tool Calling / Function Calling)
- **External Services**: Google Gmail & Google Calendar APIs

## 📁 Project Structure

```bash
/ai-agent
├── docker-compose.yml
├── README.md
├── frontend (Next.js App Router)
└── backend (Node.js & Express)
    ├── controllers
    ├── routes
    ├── services
    ├── models
    ├── Dockerfile
    ├── .env
    └── package.json
```

## ⚙️ Essential Prerequisites
- [Node.js](https://nodejs.org/en/) & npm
- [MongoDB Atlas](https://www.mongodb.com/cloud/atlas) connecting string URL
- [OpenAI API Key](https://platform.openai.com/api-keys)
- **Google Cloud Console Setup:**
  - Create a project and enable both the **Gmail API** and **Google Calendar API**.
  - Setup OAuth consent screen and obtain:
    - `CLIENT_ID`
    - `CLIENT_SECRET`
    - `REFRESH_TOKEN` (Can use Google OAuth Playground with your own client credentials to generate this).

## 🚀 Native Setup Instructions

### 1. Backend Setup

1. Navigate to the backend folder:
   ```bash
   cd backend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Configure environment variables in `backend/.env`:
   ```bash
   PORT=5000
   MONGO_URI=your_mongodb_uri
   OPENAI_API_KEY=your_openai_api_key
   CLIENT_ID=your_google_client_id
   CLIENT_SECRET=your_google_client_secret
   REFRESH_TOKEN=your_google_refresh_token
   ```

4. Start the server:
   ```bash
   npm start
   ```

The server should log `Connected to MongoDB` and `Server running on port 5000`.

### 2. Frontend Setup

1. Open a new terminal and navigate to the frontend folder:
   ```bash
   cd frontend
   ```

2. Run the development server (dependencies are pre-installed):
   ```bash
   npm run dev
   ```

3. Open your browser and navigate to [http://localhost:3000](http://localhost:3000)

## 🐳 Running with Docker

Alternatively, you can run the backend server using Docker. Make sure you configure the `backend/.env` file first.

From the root `ai-agent` directory, run:

```bash
docker-compose up -d --build
```
This will build and start the backend service securely isolated.

## ✨ Usage Examples

Once connected, you can input commands through the beautiful UI:
- *"Send an email to john@gmail.com to ask about the project update."*
- *"Schedule a meeting tomorrow at 5pm about System Design."*

The backend LLM determines the tool, executes the required Google API, stores the interaction details natively into MongoDB, and returns the real-world action state.

Enjoy your customized Personal AI Assistant! 🚀
