# MCP 서버 (Model Context Protocol)

MCP는 Claude 같은 AI 모델이 외부 도구와 데이터소스에 접근할 수 있게 해주는 개방형 표준입니다.
이 프로젝트는 **파일시스템**과 **SQLite 데이터베이스** 두 가지 MCP 서버를 Docker로 제공합니다.

## 서비스 구성

### 1. Filesystem MCP Server
- **역할**: 호스트의 파일시스템에 안전하게 접근
- **마운트**: `./shared` → 컨테이너 `/home/node/shared`
- **사용처**: 파일 읽기/쓰기, 폴더 탐색, 텍스트 편집

### 2. SQLite MCP Server
- **역할**: SQLite 데이터베이스 쿼리 및 관리
- **마운트**: `./data` → 컨테이너 `/home/node/data`
- **사용처**: DB 조회, 데이터 삽입/수정/삭제

## 빠른 시작

### 1. 빌드
```bash
docker compose build
```

### 2. 실행
```bash
# 두 서버 동시 실행
docker compose up -d

# 로그 확인
docker compose logs -f
```

### 3. 중지
```bash
docker compose down
```

## Claude Desktop 설정

Claude Desktop에서 이 MCP 서버들을 사용하려면 `claude_desktop_config.json` 파일을 수정해야 합니다.

**위치**: `~/.claude/claude_desktop_config.json`

**설정 예시**:
```json
{
  "mcpServers": {
    "filesystem": {
      "command": "docker",
      "args": [
        "run",
        "--rm",
        "-i",
        "-v",
        "/home/mylaser/projects/test/docker/01-mcp-server/shared:/home/node/shared:rw",
        "mcp-filesystem"
      ]
    },
    "sqlite": {
      "command": "docker",
      "args": [
        "run",
        "--rm",
        "-i",
        "-v",
        "/home/mylaser/projects/test/docker/01-mcp-server/data:/home/node/data:rw",
        "mcp-sqlite"
      ]
    }
  }
}
```

또는 **docker compose 사용** (권장):
```json
{
  "mcpServers": {
    "filesystem": {
      "command": "docker",
      "args": [
        "compose",
        "-f",
        "/home/mylaser/projects/test/docker/01-mcp-server/docker-compose.yml",
        "run",
        "--rm",
        "filesystem"
      ]
    }
  }
}
```

## 디렉터리 구조

```
01-mcp-server/
├── docker-compose.yml        # 서비스 정의
├── Dockerfile.filesystem     # Filesystem 서버 이미지
├── Dockerfile.sqlite         # SQLite 서버 이미지
├── README.md                 # 이 파일
├── .env.example              # 환경변수 템플릿
├── shared/                   # 파일시스템 마운트 포인트
│   └── .gitkeep
└── data/                     # SQLite DB 파일 저장 위치
    └── .gitkeep
```

## 사용 예시

### Filesystem 사용
1. `./shared/` 폴더에 파일 생성
2. Claude에서 "shared 폴더의 파일 목록을 보여줘"라고 요청
3. MCP 서버가 안전하게 파일시스템에 접근

### SQLite 사용
1. `./data/` 에 `*.db` 파일 복사
2. Claude에서 "mydata.db의 테이블 목록을 보여줘" 요청
3. MCP 서버가 데이터베이스 쿼리 실행

## 주의사항

### 보안
- 컨테이너는 `node` 사용자로 실행되어 root 권한이 없습니다
- `./shared` 경로만 접근 가능하도록 격리됩니다
- SQLite 파일도 `./data` 디렉터리로 제한됩니다

### 성능
- stdio 모드로 실행되어 낮은 지연시간(latency)을 제공합니다
- 각 서버는 독립적인 컨테이너에서 실행됩니다

### 데이터 영속성
- `./shared`, `./data` 는 볼륨 마운트되어 컨테이너 재시작 후에도 데이터가 유지됩니다
- 호스트 머신에 직접 저장되므로 백업도 간단합니다

## 문제 해결

### 포트 충돌
이 설정은 포트를 사용하지 않습니다 (stdio 모드). 포트 충돌 걱정 없음.

### 권한 오류
```
Error: EACCES: permission denied
```
`./shared`, `./data` 폴더의 권한을 확인하세요:
```bash
chmod 755 ./shared ./data
```

### 컨테이너 빌드 실패
```bash
docker compose build --no-cache
```

### 로그 확인
```bash
docker compose logs filesystem
docker compose logs sqlite
```

## 환경변수

`.env` 파일을 생성해서 커스터마이징할 수 있습니다 (`.env.example` 참고).

## 참고자료

- [MCP 공식 문서](https://modelcontextprotocol.io)
- [Claude 문서](https://claude.ai/docs)
- [Node.js MCP SDK](https://www.npmjs.com/package/@modelcontextprotocol/sdk)

---

**생성됨**: 2026-02-12
**Docker**: 29.2.1+
**Compose**: 5.0.2+
