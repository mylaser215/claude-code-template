# claude-code-template

Claude Code 자동화 인프라 + Docker 5종 세팅 템플릿.

## 환경

- WSL2 Ubuntu + Docker 29.2.1 + Compose 5.0.2
- Claude Code CLI

## 구조

```
.claude/
├── agents/           # 서브에이전트 3종 (haiku)
│   ├── docker-helper.md
│   ├── researcher.md
│   └── code-runner.md
├── hooks/
│   └── session-save.sh   # 세션 종료 시 MEMORY.md 자동 갱신
└── settings.json

docker/
├── 01-mcp-server/    # MCP 서버 (filesystem + SQLite)
├── 02-dev-env/       # 격리 개발환경 (Python + Node)
├── 03-ai-stack/      # Self-hosted AI (Ollama + Open WebUI + OpenCode)
├── 04-fullstack/     # 풀스택 배포 (React + FastAPI + PostgreSQL + Nginx)
└── 05-disposable/    # 일회용 도구 (Jupyter + Portainer)
```

## Docker 5종

| # | 카테고리 | 서비스 | 접속 |
|---|---------|--------|------|
| 1 | MCP 서버 | filesystem, SQLite | Claude Desktop 연동 |
| 2 | 격리 개발환경 | Python 3.12, Node 22 | 터미널 접속 |
| 3 | Self-hosted AI | Ollama + Open WebUI, OpenCode | localhost:3000 |
| 4 | 풀스택 배포 | React + FastAPI + PostgreSQL + Nginx | localhost:80 |
| 5 | 일회용 도구 | Jupyter, Portainer | :8888, :9000 |

## 사용법

```bash
# 원하는 도구 실행
cd docker/03-ai-stack
docker compose up -d

# 종료
docker compose down
```

각 폴더 안의 README.md에 상세 사용법이 있습니다.

## Claude Code 인프라

- **서브에이전트**: docker-helper, researcher, code-runner (모두 haiku 모델로 토큰 절약)
- **SessionEnd 훅**: 세션 종료 시 MEMORY.md에 자동 로그
- **프로젝트 CLAUDE.md**: 에이전트 위임 규칙, Git 단축 명령

## 버전

| 태그 | 내용 |
|------|------|
| v0.1-skeleton | .claude/ 인프라 + 빈 docker/ |
| v0.3-docker | Docker 5종 세팅 완성 |
| v1.0 | 문서화 + 템플릿 완성 |
