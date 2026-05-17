# Security Specification - The Beauty Hub & Spa

## Data Invariants
1. A booking must have valid customer contact details.
2. Booking status can only be set to 'pending' by the client.
3. CreatedAt and initial status are immutable once set by the client (status might be changed by admin later, but let's assume client only creates).
4. All IDs must match standard patterns to prevent injection.

## The "Dirty Dozen" Payloads
1. **ID Poisoning**: Attempting to create a booking with a 2KB junk string as the document ID.
2. **Status Privilege Escalation**: Creating a booking with `status: 'confirmed'`.
3. **Empty Details**: Booking with empty name/surname/phone.
4. **Invalid Price**: Negative total price.
5. **Ghost Fields**: Adding `isPromoted: true` to the booking document.
6. **Time Spoofing**: Setting `createdAt` to a future date instead of `request.time`.
7. **Unauthorized Read**: Authenticated User A trying to read Booking B (if auth was fully functional and linked). *Since we aren't enforcing strict per-user ownership yet (public creation), we'll focus on write integrity.*
8. **Malicious Array**: `items` array containing 500 objects to bloat the document.
9. **Invalid Type**: Setting `totalPrice` as a string.
10. **Orphaned Write**: (Not applicable since no parent relations yet).
11. **Update Gap**: Modifying `createdAt` field after creation.
12. **Batch Bloating**: Sending 500 booking writes in one transaction (handled by Firebase service limits, but rules can restrict sizes).

## Test Runner (Conceptual)
All the above must return PERMISSION_DENIED.
