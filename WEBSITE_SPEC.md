# WEBSITE_SPEC.md - Cupid (Encrypted Dating Platform)

> **NOTE:** This file is for the frontend developer. After the website is created, this file can be deleted from the repository.

## General Description

Cupid is a dating platform with encrypted profiles and matches. Matching occurs without revealing full personal data until both parties agree.

## Website Structure

### Home Page (/)

**Header:**
- Logo "Cupid" (click → home)
- Navigation:
  - "Discover" (click → /discover)
  - "Matches" (click → /matches)
  - "Messages" (click → /messages)
  - "My Profile" (click → /profile)
- "Connect Wallet" button

**Hero:**
- Title: "Private Dating Platform"
- Subtitle: "Find your match while keeping your data private"
- Button "Create Profile" (click → /profile/create)

**Features:**
- "Encrypted Profiles" - personal data stays private
- "Private Matching" - matching without data exposure
- "Secure Messaging" - encrypted messages
- "Selective Reveal" - reveal data only when matched

### Page "Discover" (/discover)

**Profile Cards:**
- Swipeable cards (Tinder-style) or grid view
- Each card shows:
  - Profile picture (optional, can be encrypted)
  - Age range (encrypted, shown as "***")
  - Location (general, encrypted)
  - Interests (public tags)
  - Compatibility score (encrypted percentage)
  - Button "Like" (heart icon)
  - Button "Pass" (X icon)
  - Button "View Profile" (opens modal)

**Filters:**
- Age range slider (encrypted)
- Location filter
- Interests tags
- Search bar

**Matching Algorithm:**
- Shows compatibility without revealing exact data
- "High Match" indicator (encrypted score)

### Page "Create Profile" (/profile/create)

**Form:**
- Field "Profile Picture" (image upload, optional)
- Field "Age" (number, will be encrypted)
- Field "Location" (text, general area, encrypted)
- Field "Bio" (textarea, can be encrypted)
- Field "Interests" (tags, public)
- Field "Looking For" (dropdown: Friendship, Dating, Serious Relationship)
- Field "Preferences" (age range, location, encrypted)
- Button "Encrypt Profile"
  - On click: encrypts sensitive data
  - Shows "Profile encrypted ✓"
- Button "Save Profile"
  - On click: saves encrypted profile
  - Shows "Profile created successfully"
  - Redirects to /discover

### Page "Matches" (/matches)

**Tabs:**
- "New Matches" (mutual likes)
- "Liked You" (people who liked you)
- "You Liked" (people you liked)

**Tab "New Matches":**
- Grid of matched profiles
- Each match card:
  - Profile picture
  - Name/Username
  - Match date
  - Compatibility (encrypted, button "Decrypt")
  - Button "Message" - start conversation
  - Button "View Profile" - view full profile
  - Button "Unmatch" - remove match

**Tab "Liked You":**
- List of profiles that liked you
- Button "Like Back" - create match
- Button "Pass"

**Tab "You Liked":**
- List of profiles you liked
- Status: "Waiting for response" or "Matched"

### Page "Messages" (/messages)

**Conversation List:**
- List of conversations:
  - Profile picture
  - Name
  - Last message preview (encrypted, shown as "***")
  - Timestamp
  - Unread indicator
  - Click → opens conversation

**Conversation View:**
- Messages list (encrypted, shown as "***")
- Input field for new message
- Button "Send" - sends encrypted message
- Button "Decrypt Messages" - decrypts conversation (requires confirmation)
- Button "Report" - report user

**Message Actions:**
- Each message:
  - Timestamp
  - Encrypted content ("***")
  - Button "Decrypt" - decrypt single message
  - Button "Delete"

### Page "My Profile" (/profile)

**Profile Display:**
- Profile picture
- Public info (interests, bio if not encrypted)
- Encrypted info (age, location, shown as "***")
- Button "Edit Profile"
- Button "Decrypt Profile" - decrypt all data (requires confirmation)

**Settings:**
- Privacy settings
- Notification preferences
- Blocked users list
- Delete account option

## Common UI Elements

### Modals

**Modal "Profile Details":**
- Full profile view
- Encrypted fields shown as "***"
- Button "Like" - like profile
- Button "Message" (if matched)
- Button "Decrypt" - decrypt profile (requires confirmation)
- Button "Close"

**Modal "Confirm Match":**
- "You have a new match!"
- Shows matched profile
- Button "Start Chatting"
- Button "View Profile"

**Modal "Decrypt Profile":**
- Warning: "Decrypting will reveal personal data. Continue?"
- Buttons: "Cancel", "Confirm Decrypt"

### Notifications

- "New match!" (green)
- "New message" (blue)
- "Someone liked you" (info)

### Loading

- "Encrypting profile..."
- "Finding matches..."
- "Sending message..."
- "Decrypting..."

## Navigation

- `/` - Home
- `/discover` - Discover profiles
- `/matches` - My matches
- `/messages` - Messages
- `/profile` - My profile
- `/profile/create` - Create profile

## Design

- Modern, friendly design
- Pink/red color scheme (dating theme)
- Swipeable cards or grid layout
- Encrypted data as "***" or lock icon
- Responsive design

## Technical Requirements

- Web3 wallet integration
- Zama FHEVM for profile encryption
- Display encrypted data as "***"
- Matching algorithm (off-chain or on-chain)
- Real-time messaging updates
- Image upload and storage

