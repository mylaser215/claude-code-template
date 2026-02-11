# PROGRESS

## 2026-02-12

### 완료
- Phase A: 인프라 구축
  - Git 초기화, .gitignore
  - .claude/ 에이전트 3종 (docker-helper, researcher, code-runner)
  - SessionEnd 훅 (session-save.sh)
  - 프로젝트 CLAUDE.md
  - v0.1-skeleton 태그

- Phase B: Docker 5종 세팅
  - B-1: MCP 서버 (filesystem + SQLite)
  - B-2: 격리 개발환경 (Python + Node)
  - B-3: Self-hosted AI (Ollama + Open WebUI + OpenCode)
  - B-4: 풀스택 배포 (React + FastAPI + PostgreSQL + Nginx)
  - B-5: 일회용 도구 (Jupyter + Portainer)
  - v0.3-docker 태그

- Phase C: 마무리
  - README.md 작성
  - PROGRESS.md 작성
  - v1.0 태그
  - GitHub push
