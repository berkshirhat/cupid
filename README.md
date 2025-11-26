# EncryptedDating

Dating platform with encrypted profiles and matches. Matching occurs without revealing full data.

## Overview

EncryptedDating enables dating where profiles and match preferences remain encrypted.

## Features

- Encrypted profile creation
- Private matching algorithm
- Confidential messaging
- Encrypted preferences
- Private match history
- Public decryption when matched

## Installation

```bash
npm install
```

## Usage

```bash
npm run compile
npm run deploy
```

## Structure

```
EncryptedDating/
├── dating/
│   ├── DatingPlatform.sol
│   ├── MatchingEngine.sol
│   └── MessagingSystem.sol
├── deploy/
├── test/
└── ui/
```

## Contracts

- **DatingPlatform** - Main dating platform
- **MatchingEngine** - Encrypted matching
- **MessagingSystem** - Private messaging

## Tech

- Zama FHEVM v0.9
- Hardhat
- React

MIT


