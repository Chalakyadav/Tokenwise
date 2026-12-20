TokenWise – Smarter Models, Lower Costs

TokenWise is an AI-powered LLM cost optimization platform that helps developers and businesses understand their AI workload expenses and identify opportunities to reduce costs.

Features

- LLM Cost Analysis: Estimate monthly AI spending based on requests and token usage.
- Model Comparison: Compare model costs and discover cheaper alternatives.
- AI Workload Extraction: Convert natural-language workload descriptions into structured data using Google Gemini.
- Caching Optimization: Estimate potential savings through prompt caching.
- Batch Processing: Estimate potential savings through batch processing.
- Shareable Results: Generate unique links to share analysis results.
- Price Alerts: Register for AI model pricing updates.

Technology Stack

Frontend

- React
- TypeScript
- CSS
- Vite

Backend

- Node.js
- Express.js
- MongoDB
- Mongoose
- Google Gemini API

Project Structure

TokenWise/
├── frontend/
├── backend/
│   ├── models/
│   ├── server.js
│   └── cost-engine.js
├── .gitignore
└── README.md

Getting Started

1. Clone the repository

git clone https://github.com/Chalakyadav/Tokenwise.git
cd Tokenwise

2. Install frontend dependencies

cd frontend
npm install

3. Install backend dependencies

Open another terminal:

cd backend
npm install

4. Configure environment variables

Create a ".env" file inside the backend folder.

Add:

GEMINI_API_KEY=your_gemini_api_key
MONGODB_URI=your_mongodb_connection_string

Never upload your actual API keys or database credentials.

5. Run the application

Start the backend:

cd backend
node server.js

Start the frontend:

cd frontend
npm run dev

How It Works

1. Enter your AI workload details or describe your workload in natural language.
2. TokenWise extracts workload information using Gemini.
3. Analyse the workload to estimate current AI spending.
4. Compare alternative models and optimization opportunities.
5. View estimated monthly and annual savings.
6. Generate a shareable results link.

Future Improvements

- Automated email notifications for price alerts.
- Dynamic social sharing preview images.
- Improved pricing data synchronization.
- Advanced workload analytics.
- Additional security and rate-limiting features.

Author

Chalak Yadav