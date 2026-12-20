TokenWise – Pricing Sources

1. Overview

TokenWise uses a configurable model pricing table to estimate Large Language Model (LLM) API expenses.

All prices are represented in USD per 1 million tokens.

The pricing configuration includes input and output token rates for different AI models.

---

2. Model Pricing Table

Model| Input Price ($)| Output Price ($)
GPT-5.5| 5.00| 30.00
GPT-5.4| 2.50| 15.00
GPT-5.4 mini| 0.75| 4.50
Claude Opus 5.5| 4.00| 20.00
Claude Sonnet 5.5| 2.00| 10.00
Claude Haiku 5.5| 0.10| 0.50
Gemini 4 Argon| 4.00| 20.00
Gemini 3.8 Flash| 0.75| 3.75
Gemini 3.5 Flash-Lite| 0.30| 2.50
Mistral Large 4| 0.70| 2.10
Mistral Small 4| 0.15| 0.60
Ministral 3| 0.10| 0.10
DeepSeek V4 Pro| 1.32| 3.96
DeepSeek V4 Flash| 0.30| 1.20
GPT-OSS 20B| 0.17| 0.36
GPT-OSS 120B| 0.33| 0.71
Qwen 3.8 27B| 0.80| 4.00

Note: These prices represent the values currently configured in the TokenWise pricing table. They are not independently verified live provider prices.

---

3. Official Pricing References

The following official provider resources can be used to verify model pricing:

Provider| Official Pricing Reference
OpenAI| https://openai.com/api/pricing/
Anthropic| https://www.anthropic.com/pricing
Google Gemini| https://ai.google.dev/gemini-api/docs/pricing
Mistral| https://mistral.ai/pricing
DeepSeek| https://api-docs.deepseek.com/quick_start/pricing
Qwen| https://www.alibabacloud.com/help/en/model-studio/

---

4. Cost Calculation Method

TokenWise estimates API expenses using the following formulas.

Input Token Cost

(Requests × Input Tokens ÷ 1,000,000) × Input Price

Output Token Cost

(Requests × Output Tokens ÷ 1,000,000) × Output Price

Total Estimated Cost

Input Token Cost + Output Token Cost

---

5. Pricing Assumptions and Limitations

- Pricing is currently maintained in a static configuration.
- Prices are not automatically synchronized with provider APIs.
- Actual costs may vary depending on model versions, regions and usage tiers.
- Caching and batch processing discounts depend on provider-specific policies.
- TokenWise provides estimated costs, not guaranteed billing amounts.

---

6. Future Improvements

- Automatic pricing updates.
- Historical pricing comparisons.
- Provider-specific discount calculations.
- Price change notifications.
- More accurate cost estimation using live provider data.

---

7. Conclusion

The pricing configuration provides the foundation for TokenWise's cost comparison and optimization engine.

Maintaining accurate and updated pricing information is essential for generating reliable cost estimates and meaningful model recommendations.