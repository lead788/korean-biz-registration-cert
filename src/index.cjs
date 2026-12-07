'use strict';

const { ApickError, request, pollUntilDone } = require('./client.cjs');

const OPS = {
	requestBizRegistrationCert: { path: "/rest/req_business_registration_cert", method: "POST" },
	getBizRegistrationCert: { path: "/rest/get_business_registration_cert", method: "POST" },
};

/** 사업자등록증명 발급 요청 */
function requestBizRegistrationCert(input, options) {
	return request(OPS.requestBizRegistrationCert, input, options);
}

/** 사업자등록증명 결과 조회 */
function getBizRegistrationCert(input, options) {
	return request(OPS.getBizRegistrationCert, input, options);
}

/** 접수한 작업이 끝날 때까지 기다린 뒤 결과를 돌려줍니다. */
function waitForBizRegistrationCert(id, options) {
	const opts = options || {};
	return pollUntilDone(function () {
		return getBizRegistrationCert({ transactionId: id }, opts);
	}, opts);
}

function createClient(defaults) {
	const base = defaults || {};
	function bind(fn) { return function (input, options) { return fn(input, Object.assign({}, base, options)); }; }
	return {
		requestBizRegistrationCert: bind(requestBizRegistrationCert),
		getBizRegistrationCert: bind(getBizRegistrationCert),
		waitForBizRegistrationCert: function (id, options) { return waitForBizRegistrationCert(id, Object.assign({}, base, options)); },
	};
}

module.exports = requestBizRegistrationCert;
module.exports.default = requestBizRegistrationCert;
Object.assign(module.exports, { requestBizRegistrationCert, getBizRegistrationCert, waitForBizRegistrationCert, createClient, ApickError });
