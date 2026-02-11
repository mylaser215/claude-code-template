# claude-code-template

## 프로젝트
Docker 5종 세팅 + Claude Code 자동화 템플릿.
WSL2 Ubuntu + Docker 29.2.1 + Compose 5.0.2.

## 규칙
- 서브에이전트(haiku) 병렬 활용 → 토큰 절약
- Docker 작업 → docker-helper 에이전트 위임
- 리서치 → researcher 에이전트 위임
- 세션 종료 시 MEMORY.md 자동 갱신 (SessionEnd 훅)
- "백업" → git add . && git commit
- "세션저장" → MEMORY.md 수동 갱신

## 구조
- `docker/` → Docker 5종 세팅
- `.claude/agents/` → 서브에이전트 3종 (docker-helper, researcher, code-runner)
- `.claude/hooks/` → session-save.sh
- `PROGRESS.md` → 진행 추적
