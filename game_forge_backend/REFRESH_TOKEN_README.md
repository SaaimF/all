# Refresh Token Implementation

This document describes the refresh token functionality that has been added to the Game Forge Backend.

## Overview

The refresh token system provides a secure way to maintain user sessions without requiring frequent re-authentication. It uses a two-token approach:

- **Access Token**: Short-lived (1 hour) JWT token for API access
- **Refresh Token**: Long-lived (7 days) secure token for obtaining new access tokens

## New Models

### RefreshToken Model
- Stores refresh tokens with user association
- Includes expiration and revocation tracking
- Automatically cleaned up when expired

## New Endpoints

### 1. Login (Updated)
**POST** `/api/login`

Now returns both access and refresh tokens:
```json
{
  "message": "Login successful",
  "accessToken": "jwt_token_here",
  "refreshToken": "refresh_token_here",
  "user": {
    "id": 1,
    "first_name": "John",
    "last_name": "Doe",
    "email": "john@example.com",
    "roleNames": ["buyer"],
    "kycStatus": "approved",
    "rejectionReason": null
  }
}
```

### 2. Refresh Token
**POST** `/api/refresh-token`

Request body:
```json
{
  "refreshToken": "refresh_token_here"
}
```

Response:
```json
{
  "message": "Token refreshed successfully",
  "accessToken": "new_jwt_token_here",
  "refreshToken": "same_refresh_token_here"
}
```

### 3. Logout
**POST** `/api/logout`

Request body:
```json
{
  "refreshToken": "refresh_token_here"
}
```

Response:
```json
{
  "message": "Logged out successfully"
}
```

### 4. Logout All Devices
**POST** `/api/logout-all`

Requires authentication. Revokes all refresh tokens for the authenticated user.

Response:
```json
{
  "message": "Logged out from all devices successfully"
}
```

## Security Features

1. **Token Rotation**: Refresh tokens remain valid until explicitly revoked
2. **Revocation**: Tokens can be revoked individually or for all user sessions
3. **Expiration**: Automatic cleanup of expired tokens
4. **Secure Generation**: Uses crypto.randomBytes for secure token generation
5. **Database Storage**: Tokens are stored securely in the database

## Usage Flow

1. User logs in and receives both access and refresh tokens
2. Use access token for API requests
3. When access token expires, use refresh token to get a new access token
4. On logout, revoke the refresh token
5. For security, users can logout from all devices

## Database Changes

The system automatically creates a `refresh_tokens` table with the following structure:
- `id`: Primary key
- `token`: The refresh token string
- `userId`: Foreign key to users table
- `expiresAt`: Token expiration date
- `isRevoked`: Boolean flag for token revocation
- `createdAt` and `updatedAt`: Timestamps

## Environment Variables

Make sure your `.env` file includes:
```
JWT_SECRET=your_jwt_secret_here
```

## Error Handling

The system handles various error scenarios:
- Invalid or expired refresh tokens
- Missing refresh tokens
- Database connection issues
- Token revocation failures

## Best Practices

1. Store refresh tokens securely (e.g., in HTTP-only cookies)
2. Implement automatic token refresh on the frontend
3. Handle token expiration gracefully
4. Use HTTPS in production
5. Regularly clean up expired tokens
