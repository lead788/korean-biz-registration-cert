export interface ApickOptions {
	/** 에이픽 인증키. 생략하면 APICK_API_KEY 환경변수를 씁니다. */
	apiKey?: string;
	/** true 이면 요금이 차감되지 않는 고정 응답(/test)으로 호출합니다. */
	test?: boolean;
	baseUrl?: string;
	timeoutMs?: number;
}
export interface PollOptions extends ApickOptions { intervalMs?: number; waitTimeoutMs?: number; format?: "pdf" | "json"; }
export interface ApickResponse<T = Record<string, unknown>> {
	data: T;
	api: { success: boolean; cost: number; ms?: number; pl_id?: number };
}
export interface ApickPdfResult { status: number; contentType: "application/pdf"; buffer: Buffer; }
export interface ApickWaiting { status: 202; waiting: true; retryAfter: number | null; data: unknown; api?: unknown; }
export class ApickError extends Error {
	status: number;
	code: string | null;
	response: unknown;
}

export interface RequestBizRegistrationCertInput {
	/** 사업자등록번호 */
	business_no: string;
	/** 사용 용도 */
	use_purpose: string;
	/** 제출처 */
	submit_to: string;
	/** 수령 방법 코드(04 팩스, 12 전자문서지갑 등) */
	delivery: string;
	/** delivery 가 04 일 때 팩스번호 */
	fax_no?: string;
	/** delivery 가 12 일 때 지갑 주소 */
	wallet_address?: string;
	/** 영문 발급 여부 */
	engl_yn?: string;
	/** 발급 부수 */
	quantity?: number;
	/** 수신 이메일 */
	email?: string;
	/** 결과 형식 */
	format?: string;
	/** 대표자 본인 확인 동의 */
	agreed?: boolean;
	/** 확인된 대표자 식별자(90일 유효) */
	bind_id?: string;
	/** corporate 또는 personal */
	business_type?: string;
	/** certificate 또는 simple */
	auth_type?: string;
	/** 등록한 인증서 식별자 */
	certificate_id?: string;
}
/** 사업자등록증명 발급 요청 */
export function requestBizRegistrationCert(input: RequestBizRegistrationCertInput, options?: ApickOptions): Promise<ApickResponse>;

export interface GetBizRegistrationCertInput {
	/** 접수 응답의 transactionId 입니다. */
	transactionId: string;
}
/** 사업자등록증명 결과 조회 */
export function getBizRegistrationCert(input: GetBizRegistrationCertInput, options?: ApickOptions): Promise<ApickPdfResult | ApickWaiting | ApickResponse>;

export function waitForBizRegistrationCert(id: string, options?: PollOptions): Promise<ApickPdfResult | ApickResponse>;

export interface ApickClient {
	requestBizRegistrationCert(input: RequestBizRegistrationCertInput, options?: ApickOptions): Promise<ApickResponse>;
	getBizRegistrationCert(input: GetBizRegistrationCertInput, options?: ApickOptions): Promise<ApickPdfResult | ApickWaiting | ApickResponse>;
	waitForBizRegistrationCert(id: string, options?: PollOptions): Promise<ApickPdfResult | ApickResponse>;
}
export function createClient(defaults?: ApickOptions): ApickClient;
declare const main: typeof requestBizRegistrationCert;
export default main;
