TokenWise – Test Documentation

Testing Approach

TokenWise has been tested manually through its frontend and backend workflows.

Test Cases

Test ID|   Test Scenario               | Expected Result| Status
TC01   | Open the application          | Homepage loads successfully| Passed
TC02   | Enter valid workload details  | Form accepts the input| Passed
TC03   | Submit incomplete workload    | Validation message appears| Passed
TC04   | Analyse a valid workload      | Cost analysis is generated| Passed
TC05   | Enter workload description    | Gemini extracts workload details| Passed
TC06   | Use caching percentage        | Estimated caching savings are calculated| Passed
TC07   |Use batch processing percentage| Estimated batch savings are calculated| Passed
TC08   | Generate a shareable result   | Unique share URL is generated| Passed
TC09   | Open a shared result URL| Saved analysis is displayed| Passed
TC10   | Register for price alerts| Registration is stored in MongoDB| Passed
TC11   | Submit an invalid email| Validation error is returned| Passed
TC12   | Submit a duplicate email| Duplicate registration is rejected| Passed

Build Verification

- Frontend production build completed successfully.
- Backend server starts successfully.
- MongoDB connection verified.
- Gemini workload extraction tested.
- Shared result retrieval tested.

Known Limitations

- Automated test coverage is not yet implemented.
- Email notification delivery is not implemented.
- Production deployment testing is pending.
- Rate limiting requires further implementation.

Conclusion

The core application workflows have been manually tested. Further automated and production testing is recommended before a full production release.