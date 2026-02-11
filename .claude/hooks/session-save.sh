#!/bin/bash
# SessionEnd 훅: MEMORY.md에 세션 종료 로그 자동 추가

INPUT=$(cat)
SESSION_ID=$(echo "$INPUT" | jq -r '.session_id // "unknown"')
REASON=$(echo "$INPUT" | jq -r '.end_reason // "unknown"')

MEMORY_DIR="$HOME/.claude/projects/-home-mylaser-projects-test/memory"
MEMORY_FILE="$MEMORY_DIR/MEMORY.md"
TIMESTAMP=$(date '+%Y-%m-%d %H:%M')

# MEMORY.md가 없으면 기본 템플릿 생성
if [ ! -f "$MEMORY_FILE" ]; then
  mkdir -p "$MEMORY_DIR"
  cat > "$MEMORY_FILE" << 'TEMPLATE'
# MEMORY - 세션 기록

## 현재 상태
- 초기 상태

## 다음 할 일
- 없음

## 환경
- Ubuntu (WSL2) + Docker + Claude Code
TEMPLATE
fi

# 세션 종료 로그 추가
echo "" >> "$MEMORY_FILE"
echo "### 세션 로그 [$TIMESTAMP]" >> "$MEMORY_FILE"
echo "- 세션: ${SESSION_ID:0:8}" >> "$MEMORY_FILE"
echo "- 종료: $REASON" >> "$MEMORY_FILE"

exit 0
