# korean-biz-registration-cert — 사업자등록증명 발급 (Korean business registration certificate issuance)

[![npm](https://img.shields.io/npm/v/korean-biz-registration-cert.svg)](https://www.npmjs.com/package/korean-biz-registration-cert) [![license](https://img.shields.io/npm/l/korean-biz-registration-cert.svg)](LICENSE)

**사업자등록증명을 발급받는 Node.js 라이브러리(요청→승인→결과).** Issue a Korean business registration certificate with an approve-and-wait flow.

의존성 없음 · Node.js 18+ · TypeScript 타입 포함 · ESM/CommonJS 지원

## 30초 시작

```bash
npm install korean-biz-registration-cert
```

```js
const { requestBizRegistrationCert } = require('korean-biz-registration-cert');

// 인증키는 APICK_API_KEY 환경변수 또는 { apiKey } 옵션으로 전달합니다.
const result = await requestBizRegistrationCert({ business_no: 'sample-business_no', use_purpose: 'sample-use_purpose', submit_to: 'sample-submit_to', delivery: 'sample-delivery', fax_no: 'sample-fax_no' });
console.log(result.data);
```

## 먼저 요금 없이 체험하기

1. [에이픽](https://apick.app/?utm_source=github&utm_medium=lib&utm_campaign=korean-biz-registration-cert)에 가입하고 인증키를 발급받습니다. 가입하면 무료 포인트가 지급됩니다.
2. `{ test: true }` 옵션을 주면 요금이 차감되지 않는 고정 응답으로 연동을 확인할 수 있습니다. 응답 값은 형식 확인용 예시이며 실제 조회 결과가 아닙니다.

```js
await requestBizRegistrationCert({ business_no: 'sample-business_no', use_purpose: 'sample-use_purpose', submit_to: 'sample-submit_to', delivery: 'sample-delivery', fax_no: 'sample-fax_no' }, { test: true });
```

## 제공 함수

| 함수 | 설명 | 판매가 |
| --- | --- | --- |
| `requestBizRegistrationCert()` | 사업자등록증명 발급 요청 | 20P |
| `getBizRegistrationCert()` | 사업자등록증명 결과 조회 | 개발가이드 참고 |
| `waitForBizRegistrationCert(id)` | 휴대폰 승인과 결과 준비가 끝날 때까지 기다려 결과를 돌려줍니다 | - |

요금은 실제 호출 기준으로 차감되며 오류 응답은 차감되지 않습니다. 자세한 단가와 규칙은 개발가이드를 확인하세요.

### `requestBizRegistrationCert(input, options?)` — 사업자등록증명 발급 요청

| 파라미터 | 타입 | 필수 | 설명 |
| --- | --- | --- | --- |
| `business_no` | string | 필수 | 사업자등록번호 |
| `use_purpose` | string | 필수 | 사용 용도 |
| `submit_to` | string | 필수 | 제출처 |
| `delivery` | string | 필수 | 수령 방법 코드(04 팩스, 12 전자문서지갑 등) |
| `fax_no` | string | 조건부 | delivery 가 04 일 때 팩스번호 |
| `wallet_address` | string | 조건부 | delivery 가 12 일 때 지갑 주소 |
| `engl_yn` | string | 선택 | 영문 발급 여부 |
| `quantity` | integer | 선택 | 발급 부수 |
| `email` | string | 선택 | 수신 이메일 |
| `format` | string | 선택 | 결과 형식 |
| `agreed` | boolean | 선택 | 대표자 본인 확인 동의 |
| `bind_id` | string | 선택 | 확인된 대표자 식별자(90일 유효) |
| `business_type` | string | 선택 | corporate 또는 personal |
| `auth_type` | string | 선택 | certificate 또는 simple |
| `certificate_id` | string | 선택 | 등록한 인증서 식별자 |

### `getBizRegistrationCert(input, options?)` — 사업자등록증명 결과 조회

| 파라미터 | 타입 | 필수 | 설명 |
| --- | --- | --- | --- |
| `transactionId` | string | 필수 | 접수 응답의 transactionId 입니다. |

## 옵션

```js
{ apiKey, test, baseUrl, timeoutMs }
```

- `apiKey` — 생략하면 `APICK_API_KEY` 환경변수를 사용합니다.
- `test` — `true` 이면 요금 없는 고정 응답으로 호출합니다.
- 실패하면 `ApickError`(`status`, `code`, `message`, `response`)를 던집니다.

## 승인 후 결과 받기 — `waitForBizRegistrationCert`

```js
const { requestBizRegistrationCert, waitForBizRegistrationCert } = require('korean-biz-registration-cert');
const accepted = await requestBizRegistrationCert({ business_no: 'sample-business_no', use_purpose: 'sample-use_purpose', submit_to: 'sample-submit_to', delivery: 'sample-delivery', fax_no: 'sample-fax_no' });
// 사용자가 휴대폰에서 승인할 때까지 기다린 뒤 결과를 돌려줍니다.
const result = await waitForBizRegistrationCert(accepted.data.transactionId);
```

## AI 에이전트로 쓰기

Claude·Cursor 같은 MCP 클라이언트에서는 [`apick-mcp`](https://www.npmjs.com/package/apick-mcp)로 에이픽 도구를 바로 쓸 수 있습니다.

## 자주 묻는 질문

**어떻게 동작하나요?**

접수 함수로 인증 요청을 보내면 사용자가 휴대폰에서 승인합니다. 승인과 결과 준비가 끝날 때까지 wait 함수가 기다린 뒤 결과를 돌려줍니다. 승인 유효시간은 5분입니다.

**접수만 하면 요금이 나가나요?**

접수에는 20P 의 인증 요청 요금이 있고, 결과 단가는 결과가 처음 제공될 때 1회 차감됩니다. 같은 결과의 재조회는 무료입니다.

**실패하면 어떻게 되나요?**

대표자 본인 확인과 인증 방식은 개발가이드 안내를 따라야 합니다. 승인 거부·만료·실패 응답은 결과 요금이 차감되지 않습니다.

## 함께 쓰는 라이브러리

| 패키지 | npm | GitHub |
| --- | --- | --- |
| korean-biz-detail | [npm](https://www.npmjs.com/package/korean-biz-detail) | [GitHub](https://github.com/lead788/korean-biz-detail) |
| korean-venture-check | [npm](https://www.npmjs.com/package/korean-venture-check) | [GitHub](https://github.com/lead788/korean-venture-check) |

## 링크

- [개발가이드](https://apick.app/dev_guide/data_business_registration_cert?utm_source=github&utm_medium=lib&utm_campaign=korean-biz-registration-cert)
- [에이픽](https://apick.app/?utm_source=github&utm_medium=lib&utm_campaign=korean-biz-registration-cert)
- 통합 SDK: [`apick-api`](https://www.npmjs.com/package/apick-api)

## 라이선스

MIT
