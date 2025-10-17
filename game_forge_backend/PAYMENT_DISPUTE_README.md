# Payment Dispute Status Implementation

This document describes the payment dispute functionality that has been added to the Game Forge Backend payment system.

## Overview

The payment dispute system automatically manages payment status when disputes are created or resolved. When a dispute is created for a post, all related payments are automatically set to "dispute" status, and when the dispute is resolved, the payment status is updated accordingly.

## Payment Status Flow

### Normal Flow:
1. **pending** → **approved** (admin approval)
2. **pending** → **declined** (admin rejection)

### Dispute Flow:
1. **pending/approved** → **dispute** (when dispute is created)
2. **dispute** → **approved/declined** (after dispute resolution and admin decision)

## Database Changes

The `payment` table now includes "dispute" as a valid status:
- `status`: ENUM field now includes "dispute" as a valid value
- Valid values: "pending", "approved", "declined", "dispute"

## Automatic Payment Status Updates

### When Dispute is Created:
- All payments for the disputed post are automatically set to "dispute" status
- Only affects payments with status "pending" or "approved"
- Payments already "declined" remain unchanged

### When Dispute is Resolved:
- Payments remain in "dispute" status until admin makes final decision
- Admin must manually resolve each disputed payment

## Updated Endpoints

### 1. Create Dispute (Updated)
**POST** `/api/dispute`

Response now includes payment status update confirmation:
```json
{
  "id": 1,
  "buyerId": 123,
  "sellerId": 456,
  "postId": 789,
  "reason": "Item not as described",
  "status": "open",
  "createdAt": "2024-01-01T00:00:00.000Z",
  "updatedAt": "2024-01-01T00:00:00.000Z",
  "message": "Dispute created and payment status updated to dispute"
}
```

### 2. Update Payment (Updated)
**PUT** `/api/payment/:id`

Now accepts "dispute" as a valid status:
```json
{
  "status": "dispute",
  "rejectionReason": null
}
```

## New Endpoints

### 1. Get All Disputed Payments
**GET** `/api/disputed-payments`

Admin only. Returns all payments currently in dispute status:
```json
{
  "message": "Disputed payments retrieved successfully",
  "count": 2,
  "payments": [
    {
      "id": 1,
      "image": "http://localhost:5000/uploads/payment/receipt.jpg",
      "status": "dispute",
      "amount": 99.99,
      "createdAt": "2024-01-01T00:00:00.000Z",
      "user": {
        "id": 123,
        "first_name": "John",
        "last_name": "Doe",
        "email": "john@example.com"
      },
      "post": {
        "id": 789,
        "title": "Game Account for Sale"
      }
    }
  ]
}
```

### 2. Get Disputed Payments by Post
**GET** `/api/disputed-payments/post/:postId`

Admin only. Returns disputed payments for a specific post:
```json
{
  "message": "Disputed payments for post retrieved successfully",
  "count": 1,
  "payments": [
    {
      "id": 1,
      "image": "http://localhost:5000/uploads/payment/receipt.jpg",
      "status": "dispute",
      "amount": 99.99,
      "createdAt": "2024-01-01T00:00:00.000Z",
      "user": {
        "id": 123,
        "first_name": "John",
        "last_name": "Doe",
        "email": "john@example.com"
      }
    }
  ]
}
```

### 3. Resolve Disputed Payment
**PUT** `/api/disputed-payment/:paymentId/resolve`

Admin only. Resolves a disputed payment with final decision:
```json
{
  "finalStatus": "approved",
  "rejectionReason": null
}
```

Or for declined payments:
```json
{
  "finalStatus": "declined",
  "rejectionReason": "Payment proof insufficient"
}
```

Response:
```json
{
  "message": "Payment approved successfully",
  "payment": {
    "id": 1,
    "status": "approved",
    "amount": 99.99,
    "updatedAt": "2024-01-01T00:00:00.000Z"
  }
}
```

### 4. Check if Post Has Disputed Payments
**GET** `/api/check-disputed-payments/:postId`

Returns whether a post has any payments in dispute status:
```json
{
  "hasDisputedPayments": true,
  "postId": 789
}
```

## Utility Functions

The system includes utility functions for payment dispute management:

- `setPaymentToDispute(postId)`: Sets all payments for a post to dispute status
- `updatePaymentOnDisputeResolution(disputeId, resolution)`: Updates payment status when dispute is resolved
- `hasDisputedPayments(postId)`: Checks if a post has disputed payments
- `getDisputedPayments(postId)`: Gets all disputed payments for a post
- `resolveDisputedPayment(paymentId, finalStatus, rejectionReason)`: Resolves a disputed payment
- `getAllDisputedPayments()`: Gets all payments currently in dispute status

## Business Logic

### Dispute Creation:
1. User creates dispute for a post
2. System automatically finds all payments for that post
3. Updates payment status from "pending/approved" to "dispute"
4. Sends confirmation message

### Dispute Resolution:
1. Admin resolves dispute (buyer or seller wins)
2. System keeps payments in "dispute" status
3. Admin must manually resolve each disputed payment
4. Admin can approve or decline each payment with reason

### Payment Resolution:
1. Admin reviews disputed payment
2. Makes final decision (approve/decline)
3. If declined, must provide rejection reason
4. Payment status updated to final status

## Validation

The payment update validation now accepts "dispute" as a valid status:
- Valid statuses: "pending", "approved", "declined", "dispute"
- Rejection reason required only when status is "declined"

## Error Handling

The system handles various error scenarios:
- Invalid payment status values
- Payment not found when resolving
- Payment not in dispute status when trying to resolve
- Missing rejection reason when declining
- Dispute not found when updating payment status

## Frontend Integration

When implementing the frontend:

1. **Dispute Creation**: Show confirmation that payment status has been updated
2. **Payment Management**: Add "dispute" status to payment status filters
3. **Admin Dashboard**: Add section for managing disputed payments
4. **Payment Resolution**: Provide interface for admins to approve/decline disputed payments
5. **Status Indicators**: Show visual indicators for disputed payments

## Best Practices

1. Always check payment status before allowing actions
2. Provide clear messaging when payments are in dispute
3. Require rejection reasons when declining payments
4. Keep audit trail of payment status changes
5. Notify users when their payment status changes to dispute
6. Allow admins to review all disputed payments in one place
