# Codex Chat Bridge

같은 프로젝트의 다른 채팅에 질문하고, 지금 작업 중인 채팅에서 답변을 받아보세요.

> **예시** · “로그인 설계” 채팅에 세션 만료 시간을 물어보면 그 채팅이 이전 논의를 바탕으로 답합니다. 질문과 답변은 상대 채팅에도 남습니다.

[설치](#설치) · [사용 예시](#사용-예시) · [업데이트](#업데이트) · [동작 범위](#동작-범위)

## 설치

Codex 데스크톱과 Git이 필요합니다. 터미널에서 `codex --version`과 `git --version`이 실행되는지 확인한 뒤 아래 두 줄을 차례로 실행하세요.

```powershell
codex plugin marketplace add https://github.com/G-LePiz/Codex-Chat-Bridge.git --ref main
codex plugin add codex-chat-bridge@chat-bridge-local
```

Codex에서 같은 프로젝트에 채팅을 두 개 이상 열고, 새 채팅에 아래 목록 명령을 입력하세요. 스킬이 보이지 않으면 앱을 다시 시작하세요.

별도 훅 신뢰나 NAS 설정은 필요 없습니다. 로컬 채팅 목록·전송·대기·조회 도구와 `CODEX_THREAD_ID`를 지원하는 Codex 데스크톱 환경에서 동작합니다.

## 사용 예시

새 Codex 데스크톱 채팅에서 `$codex-chat-bridge:chat-bridge`를 선택하세요.

```text
$codex-chat-bridge:chat-bridge 목록
$codex-chat-bridge:chat-bridge "로그인 설계" 세션 만료 시간을 몇 분으로 정했어?
```

정확한 제목이나 목록에 표시된 전체 채팅 ID를 사용하세요. 같은 제목이 여러 개면 ID로 선택하세요. 작업 중인 채팅은 작업이 끝난 뒤 다시 요청하세요.

답변을 확인하지 못한 경우 안내받은 ID와 조회 키로 다시 확인하세요. 질문을 다시 보내지 않습니다.

```text
$codex-chat-bridge:chat-bridge 답변 확인 채팅 ID <id> 조회 키 <key>
```

## 업데이트

새 버전이 올라오면 아래 두 줄을 실행하고 새 채팅에서 사용하세요.

```powershell
codex plugin marketplace upgrade chat-bridge-local
codex plugin add codex-chat-bridge@chat-bridge-local
```

`chat-bridge-local`은 이 저장소의 마켓플레이스 이름입니다. 이미 개발 폴더에서 직접 설치했다면 `codex plugin marketplace list`로 등록된 원본을 확인하세요. 로컬 폴더를 등록한 경우 GitHub 변경 사항이 자동으로 반영되지 않습니다.

## 동작 범위

- 현재 방과 보관된 방을 제외하고 프로젝트 ID가 일치하는 로컬 Codex 채팅만 선택합니다.
- 명시적으로 요청한 질문을 한 번 보냅니다. 수신 방은 자체 맥락에서 답하며 추가 모델 사용량이 발생합니다. 민감한 내용은 질문에 넣지 마세요.
- 최근 10개 턴에서 요청 식별자가 일치하는 완료된 최종 답변을 찾습니다. 식별자가 누락되거나 조회 범위를 벗어나면 답변 미확인으로 표시됩니다. 식별자는 답변 구분용이며 인증 수단이 아닙니다.
- 대화 전체를 동기화하거나 백그라운드에서 계속 대화하지 않습니다.

개발 테스트는 `node --test bridge.test.cjs`로 실행합니다.
