// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

/// @title Guestbook - 온체인 방명록
/// @notice 누구나 메시지를 남길 수 있고, 전체 목록을 조회할 수 있습니다.
contract Guestbook {
    struct Entry {
        address author;
        string message;
        uint256 timestamp;
    }

    Entry[] private entries;

    /// @notice 새 방명록이 작성될 때 발생
    event NewEntry(address indexed author, string message, uint256 timestamp);

    /// @notice 방명록 메시지를 작성합니다.
    /// @param message 남길 메시지 (빈 문자열 불가)
    function sign(string calldata message) external {
        require(bytes(message).length > 0, "Guestbook: empty message");
        require(bytes(message).length <= 280, "Guestbook: message too long");

        entries.push(Entry({author: msg.sender, message: message, timestamp: block.timestamp}));

        emit NewEntry(msg.sender, message, block.timestamp);
    }

    /// @notice 작성된 모든 방명록을 조회합니다.
    function getEntries() external view returns (Entry[] memory) {
        return entries;
    }

    /// @notice 작성된 방명록 총 개수를 반환합니다.
    function total() external view returns (uint256) {
        return entries.length;
    }
}
