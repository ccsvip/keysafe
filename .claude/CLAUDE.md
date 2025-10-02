# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

KeySafe is a secure key management system designed to store and manage commonly used credentials, API keys, and sensitive configuration fields.

## Project Requirements

**核心功能 (Core Features):**
- 安全存储敏感信息（密码、API密钥、令牌等）
- 支持常用字段的分类和标签管理
- 加密存储，确保数据安全
- 搜索和快速检索功能
- 导入/导出功能（加密格式）

## Development Workflow

**重要流程 (Important Process):**
每次代码修改后必须执行以下步骤：
1. 使用 repomix mcp 打包项目
2. 更新 `项目说明.md`
3. 更新 `依赖分析报告.md`

## Architecture Considerations

**Security First:**
- All sensitive data must be encrypted at rest
- Use industry-standard encryption (AES-256 or equivalent)
- Implement secure key derivation (PBKDF2, Argon2, or scrypt)
- Never log or expose plaintext credentials

**Data Structure:**
- Support flexible field schemas for different credential types
- Common fields: service name, username, password, API keys, notes, URLs, tags
- Metadata: creation date, last modified, last accessed

**Storage:**
- Local encrypted file storage or secure database backend
- Consider using SQLite with SQLCipher for encryption
- Implement proper backup and recovery mechanisms
