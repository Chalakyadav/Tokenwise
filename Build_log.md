TokenWise – Build Log

Project Development History

Phase 1: Project Setup

- Created the React + TypeScript frontend using Vite.
- Set up the Node.js and Express backend.
- Organized frontend and backend into separate folders.
- Initialized Git for version control.

Phase 2: Frontend Development

- Created the workload input interface.
- Added provider and model selection.
- Implemented multiple workload inputs.
- Added workload validation.
- Created a separate results page.
- Added cost and savings cards.

Phase 3: Cost Optimization Engine

- Implemented token-based cost calculations.
- Added model comparison.
- Added cheaper model recommendations.
- Implemented estimated caching savings.
- Implemented estimated batch processing savings.
- Added monthly and annual savings calculations.

Phase 4: Backend Integration

- Connected frontend to Express APIs.
- Implemented "/api/analyze".
- Implemented "/api/extract".
- Implemented "/api/results".
- Implemented "/api/results/:id".
- Implemented "/api/price-alerts".

Phase 5: AI Integration

- Integrated Google Gemini API.
- Implemented natural-language workload extraction.
- Converted workload descriptions into structured data.
- Connected extracted data to the analysis workflow.

Phase 6: Database Integration

- Connected MongoDB using Mongoose.
- Created models for price alerts and analysis results.
- Implemented persistent storage for registrations and shared results.

Phase 7: Sharing and Testing

- Implemented unique shareable result URLs.
- Tested shared result retrieval.
- Tested AI workload extraction.
- Tested workload analysis.
- Verified frontend production build.

Phase 8: Version Control

- Created a public GitHub repository.
- Added a root ".gitignore".
- Initialized Git.
- Committed the project.
- Pushed the source code to GitHub.

Current Status

The core application features have been implemented and tested locally.

Remaining work includes deployment, additional automated tests, email notifications, dynamic preview images and further security improvements.