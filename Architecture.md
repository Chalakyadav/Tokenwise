TokenWise – System Architecture

1. Overview

TokenWise follows a client-server architecture consisting of a React frontend, Node.js/Express backend, MongoDB database and Google Gemini API integration.

2. Architecture Components

Frontend

- Built using React, TypeScript and Vite.
- Collects workload information from users.
- Sends workload data to backend APIs.
- Displays cost analysis, optimization recommendations and savings.
- Provides natural-language workload extraction and shareable results.

Backend

- Built using Node.js and Express.js.
- Receives and validates frontend requests.
- Calculates estimated LLM costs.
- Compares available model alternatives.
- Integrates with Google Gemini for workload extraction.
- Stores price alerts and shared results in MongoDB.

Database

MongoDB stores:

- Price alert registrations.
- Saved workload analysis results.
- Shareable result identifiers.

AI Integration

Google Gemini API processes natural-language workload descriptions and extracts:

- Monthly requests.
- Input tokens.
- Output tokens.
- Task type.

3. Application Flow

Workload Analysis

1. User enters workload information.
2. Frontend sends a POST request to "/api/analyze".
3. Backend validates and processes workload data.
4. Cost engine calculates current and optimized costs.
5. Backend returns analysis results.
6. Frontend displays savings and recommendations.

AI Workload Extraction

1. User enters a natural-language description.
2. Frontend sends it to "/api/extract".
3. Backend sends the description to Google Gemini.
4. Gemini returns structured JSON.
5. Backend returns extracted information.
6. Frontend populates the workload form.

Shareable Results

1. Frontend sends workload and analysis data to "/api/results".
2. Backend saves the information in MongoDB.
3. Backend generates a unique result ID.
4. Frontend creates a shareable URL.
5. Shared URLs retrieve saved results using "/api/results/:id".

Price Alerts

1. User submits name, email and company.
2. Frontend sends the details to "/api/price-alerts".
3. Backend validates the submitted information.
4. MongoDB stores the registration.

4. Technology Stack

Layer| Technology
Frontend| React, TypeScript, Vite
Backend| Node.js, Express.js
Database| MongoDB
ODM| Mongoose
AI| Google Gemini API
Version Control| Git, GitHub

5. Security Considerations

- API keys are stored in environment variables.
- Environment files are excluded through ".gitignore".
- Backend validates incoming workload and registration data.
- MongoDB stores persistent application data.

6. Future Improvements

- API rate limiting.
- Automated price alert emails.
- Dynamic social preview images.
- Automated pricing updates.
- Authentication and user accounts.