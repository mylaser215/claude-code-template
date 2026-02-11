# MCP 서버 - 빠른 시작 가이드

## 1. 빌드

```bash
cd /home/mylaser/projects/test/docker/01-mcp-server/
docker compose build
```

**출력 예시:**
```
[+] Building 45.2s (20/20) FINISHED
 => [01-mcp-server-filesystem] Building ...
 => [01-mcp-server-sqlite] Building ...
 Image 01-mcp-server-filesystem Built
 Image 01-mcp-server-sqlite Built
```

## 2. 시작

```bash
docker compose up -d
```

**결과:**
- `mcp-filesystem` 컨테이너 시작 (파일시스템 액세스)
- `mcp-sqlite` 컨테이너 시작 (데이터베이스 쿼리)

## 3. 상태 확인

```bash
docker compose ps
```

**정상 출력:**
```
NAME             IMAGE                    STATUS
mcp-filesystem   01-mcp-server-filesystem Up 2 seconds
mcp-sqlite       01-mcp-server-sqlite     Up 2 seconds
```

## 4. 로그 확인

```bash
docker compose logs -f
docker compose logs filesystem
docker compose logs sqlite
```

## 5. 중지

```bash
docker compose down
```

## 테스트 데이터

### Filesystem 테스트
- `./shared/test.txt` - 테스트 파일
- `./shared/` 폴더에 자유롭게 파일 추가 가능

### SQLite 테스트
- `./data/schema.sql` - 데이터베이스 스키마 정의
- `./data/test.db` - 생성될 데이터베이스 파일

## Claude Desktop 연동

`.claude/claude_desktop_config.json`을 수정하여 MCP 서버를 Claude Desktop과 연동할 수 있습니다.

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
    },
    "sqlite": {
      "command": "docker",
      "args": [
        "compose",
        "-f",
        "/home/mylaser/projects/test/docker/01-mcp-server/docker-compose.yml",
        "run",
        "--rm",
        "sqlite"
      ]
    }
  }
}
```

## 문제 해결

### 포트 충돌
- 이 설정은 포트를 사용하지 않습니다 (stdio 모드 사용)

### 권한 오류
```bash
chmod 755 ./shared ./data
```

### 캐시 초기화 빌드
```bash
docker compose build --no-cache
```

### 컨테이너 강제 재시작
```bash
docker compose down -v
docker compose up -d
```

## 다음 단계

1. **Filesystem 커스터마이징**: `/Dockerfile.filesystem`에서 도구 추가
2. **SQLite 통합**: `/Dockerfile.sqlite`에서 데이터베이스 로직 구현
3. **프로덕션 배포**: environment 변수 및 리소스 제한 설정

---

**생성**: 2026-02-12
