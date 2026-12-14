# ![Codex Chat Bridge](docs/chat-bridge-cats.png)

<p align="center">
  <a href="#설치"><strong>처음 설치하기</strong></a> &nbsp; · &nbsp;
  <a href="#사용-예시"><strong>첫 질문 보내기</strong></a> &nbsp; · &nbsp;
  <a href="#업데이트">업데이트</a> &nbsp; · &nbsp;
  <a href="#도움말">도움말</a>
</p>

**같은 프로젝트의 다른 채팅에 질문하고, 지금 작업하는 채팅에서 답변을 받으세요.** 예전에 정한 내용을 확인하려고 긴 대화를 다시 읽거나 복사해 올 필요가 없습니다.

> **내가 작업 중인 채팅**　“로그인 설계”에서 세션 만료 시간을 몇 분으로 정했어?
>
> **로그인 설계에서 받은 답변 예시**　마지막 활동 후 30분으로 정했어요.

## 설치

### 1. 터미널 준비하기

Windows에서는 **PowerShell**, macOS에서는 **터미널**을 여세요. 아래 두 줄을 실행해 각각 버전 번호가 표시되는지 확인하세요.

```sh
codex --version
git --version
```

명령을 찾을 수 없다면 [Codex CLI](https://developers.openai.com/codex/cli/) 또는 [Git](https://git-scm.com/downloads)을 설치한 뒤 터미널을 다시 여세요.

### 2. 플러그인 설치하기

같은 터미널에서 두 줄을 순서대로 실행하세요. 첫 줄은 GitHub 저장소를 등록하고, 둘째 줄은 플러그인을 설치합니다.

```sh
codex plugin marketplace add https://github.com/G-LePiz/Codex-Chat-Bridge.git --ref main
codex plugin add codex-chat-bridge@chat-bridge-local
```

`Added plugin`과 `codex-chat-bridge`가 보이면 설치가 끝났습니다. 별도 서버나 훅 신뢰 설정은 필요 없습니다.

### 3. Codex에서 설치 확인하기

Codex 데스크톱에서 **기존 채팅이 있는 프로젝트**를 열고 새 채팅을 시작하세요. 이제 아래 문장을 **채팅창**에 보내세요.

```text
$codex-chat-bridge:chat-bridge 목록
```

같은 프로젝트에 있는 다른 채팅의 제목과 ID, 작업 상태를 확인할 수 있습니다. 목록이 비어 있다면 [도움말](#도움말)을 확인하세요.

## 사용 예시

### 다른 채팅에 질문하기

목록에 `로그인 설계`라는 채팅이 있다면 아래처럼 질문하세요. **따옴표 안에는 실제 채팅 제목**을 넣고, 뒤에는 그 방에 전달할 질문을 적습니다.

```text
$codex-chat-bridge:chat-bridge "로그인 설계" 세션 만료 시간을 몇 분으로 정했어?
```

상대 채팅은 그 방에서 나눈 대화를 바탕으로 답합니다. 지금 채팅에서 **출처와 답변**을 함께 확인하세요. 상대 채팅으로 이동할 필요는 없습니다.

> [!TIP]
> 처음 시험해 본다면 같은 프로젝트의 한 채팅에 “테스트 색상은 주황색이야”라고 남겨 보세요. 다른 채팅에서 목록을 확인한 뒤 위 예시의 제목을 바꾸고 “테스트 색상이 뭐였어?”라고 물어보세요.

### 답변만 다시 확인하기

답변을 받지 못했다면 질문을 다시 보내기 전에 **채팅 ID와 조회 키**로 확인하세요. 안내받은 값으로 `<id>`와 `<key>`를 각각 바꿔 넣으세요.

```text
$codex-chat-bridge:chat-bridge 답변 확인 채팅 ID <id> 조회 키 <key>
```

이 요청은 새 질문을 보내지 않습니다. 상대 채팅의 최근 10개 턴에서 조회 키가 일치하는 최종 답변만 찾습니다.

## 업데이트

새 버전이 나오면 **터미널**에서 아래 두 줄을 실행하세요. 첫 줄로 최신 배포 정보를 받아오고, 둘째 줄로 플러그인을 다시 설치합니다.

```sh
codex plugin marketplace upgrade chat-bridge-local
codex plugin add codex-chat-bridge@chat-bridge-local
```

설치 경로 끝의 버전 번호를 확인한 뒤 Codex에서 새 채팅을 열어 [목록을 다시 확인하세요](#3-codex에서-설치-확인하기).

## 도움말

| 이런 경우에는 | 이렇게 해보세요 |
| --- | --- |
| 스킬이 보이지 않아요 | Codex 데스크톱을 다시 시작한 뒤 새 채팅에서 `$`를 입력하고 `chat-bridge`를 찾아보세요. |
| 원하는 채팅이 없어요 | 두 채팅이 같은 PC의 같은 Codex 프로젝트에 속하는지 확인하세요. 현재 채팅과 보관된 채팅은 제외됩니다. |
| 제목이 같은 채팅이 여러 개예요 | 목록에서 원하는 채팅의 전체 ID를 복사해 제목 대신 넣으세요. |
| 상대 채팅이 작업 중이에요 | 작업이 끝난 뒤 다시 요청하세요. 대기 중인 질문이 자동으로 전송되지는 않습니다. |
| 답변이 왔는데 조회되지 않아요 | 상대 채팅에서 직접 확인하세요. 답변에 식별자가 없거나 최근 10개 턴을 벗어나면 자동으로 찾을 수 없습니다. |

<details>
<summary>업데이트했는데 같은 버전이 표시돼요</summary>

터미널에서 `codex plugin marketplace list`를 실행하세요. `chat-bridge-local`은 이 마켓플레이스의 이름입니다. 등록된 원본이 GitHub가 아닌 개발 폴더라면 GitHub 변경 사항이 자동으로 반영되지 않습니다.

</details>

<details>
<summary>채팅 도구 또는 프로젝트 ID를 확인할 수 없다고 나와요</summary>

이 플러그인은 Codex 데스크톱의 로컬 채팅 목록·전송·대기·조회 기능과 `CODEX_THREAD_ID`를 사용합니다. 프로젝트에 속한 로컬 채팅에서 실행하세요. 필요한 도구가 없거나 프로젝트를 확인할 수 없으면 전송을 중단합니다.

</details>

## 동작 범위

- 요청한 질문을 한 번 전달합니다. 채팅 전체를 동기화하거나 백그라운드에서 대화를 이어가지 않습니다.
- **질문과 답변은 상대 채팅에도 남습니다.** 비밀번호, 인증 키 등 민감한 정보는 질문에 넣지 마세요.
- 상대 채팅이 답변을 생성할 때도 모델 사용량이 발생합니다. 조회 키는 답변을 구분하는 용도로만 쓰입니다.

---

[스킬 동작 보기](plugins/codex-chat-bridge/skills/chat-bridge/SKILL.md) · 개발 테스트는 저장소 루트에서 `node --test bridge.test.cjs`로 실행하세요.
