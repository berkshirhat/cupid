// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

import {ZamaEthereumConfig} from "@fhevm/solidity/config/ZamaConfig.sol";

contract DatingPlatform is ZamaEthereumConfig {
    struct Profile {
        address user;
        bytes32 profileHash;
        bytes32 preferencesHash;
        bool active;
    }

    struct Match {
        address user1;
        address user2;
        uint256 matchedAt;
        bool mutual;
    }

    mapping(address => Profile) public profiles;
    mapping(address => Match[]) public matches;

    event ProfileCreated(address indexed user);
    event MatchFound(address indexed user1, address indexed user2);
    event MessageSent(address indexed from, address indexed to);

    function createProfile(
        bytes32 encryptedProfile,
        bytes32 encryptedPreferences
    ) external {
        profiles[msg.sender] = Profile({
            user: msg.sender,
            profileHash: encryptedProfile,
            preferencesHash: encryptedPreferences,
            active: true
        });
        emit ProfileCreated(msg.sender);
    }

    function findMatch(address potentialMatch) external {
        require(profiles[msg.sender].active, "Profile not active");
        require(profiles[potentialMatch].active, "Match profile not active");
        
        matches[msg.sender].push(Match({
            user1: msg.sender,
            user2: potentialMatch,
            matchedAt: block.timestamp,
            mutual: false
        }));
        
        emit MatchFound(msg.sender, potentialMatch);
    }
}


