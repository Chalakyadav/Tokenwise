TokenWise – AI Prompts Documentation

1. Overview

TokenWise uses the Google Gemini API to convert natural-language workload descriptions into structured workload information.

This document describes the prompt structure and expected AI response.

---

2. Workload Extraction Prompt

Objective

Extract relevant AI workload details from a user's natural-language description.

Input Example

We use an AI-powered document summarization system that processes
5,000 documents every month. Each request uses approximately
1,200 input tokens and generates 300 output tokens.
Most requests are summarization tasks.

Prompt Structure

Extract workload details from this description:

[USER DESCRIPTION]

Return JSON only with these fields:

- requests
- inputTokens
- outputTokens
- taskType

Use numbers for the first three fields.
Use a string for taskType.

---

3. Expected Output Format

{
  "requests": 5000,
  "inputTokens": 1200,
  "outputTokens": 300,
  "taskType": "summarization"
}

---

4. AI Processing Workflow

1. User enters a workload description.
2. Frontend sends the description to the backend.
3. Backend sends the prompt to Google Gemini.
4. Gemini processes the description.
5. Structured JSON is returned.
6. Backend sends extracted values to the frontend.
7. Frontend populates the workload form.

---

5. Prompt Design Considerations

- Request structured JSON output.
- Specify the expected field names.
- Clearly define data types.
- Keep the extraction task focused.
- Avoid unnecessary generated information.

---

6. Limitations

- Extraction accuracy depends on the information provided by the user.
- Missing values may require manual correction.
- AI-generated values should be reviewed before analysis.
- The application currently focuses on extracting basic workload information.

---

7. Future Improvements

- Better handling of incomplete descriptions.
- Improved validation of extracted values.
- Support for additional workload parameters.
- More robust error handling.
- Prompt evaluation using multiple real-world examples.