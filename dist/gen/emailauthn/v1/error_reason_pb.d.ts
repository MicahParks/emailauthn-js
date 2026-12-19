import type { GenEnum, GenFile } from "@bufbuild/protobuf/codegenv2";
/**
 * Describes the file emailauthn/v1/error_reason.proto.
 */
export declare const file_emailauthn_v1_error_reason: GenFile;
/**
 * The `reason` of the `google.rpc.ErrorInfo` detail, with domain `emailauthn.com`, on every
 * error EmailAuthn returns on purpose. A request it cannot parse and an internal failure carry
 * none. Each value's name without the `ERROR_REASON_` prefix is the string sent. AIP-193.
 *
 * @generated from enum emailauthn.v1.ErrorReason
 */
export declare enum ErrorReason {
    /**
     * @generated from enum value: ERROR_REASON_UNSPECIFIED = 0;
     */
    UNSPECIFIED = 0,
    /**
     * @generated from enum value: ERROR_REASON_API_KEY_INVALID = 1;
     */
    API_KEY_INVALID = 1,
    /**
     * The method needs a secret key.
     *
     * @generated from enum value: ERROR_REASON_SECRET_KEY_REQUIRED = 2;
     */
    SECRET_KEY_REQUIRED = 2,
    /**
     * @generated from enum value: ERROR_REASON_ORIGIN_NOT_ALLOWED = 3;
     */
    ORIGIN_NOT_ALLOWED = 3,
    /**
     * @generated from enum value: ERROR_REASON_REDIRECT_URI_NOT_ALLOWED = 4;
     */
    REDIRECT_URI_NOT_ALLOWED = 4,
    /**
     * @generated from enum value: ERROR_REASON_CAPTCHA_REQUIRED = 5;
     */
    CAPTCHA_REQUIRED = 5,
    /**
     * @generated from enum value: ERROR_REASON_CAPTCHA_FAILED = 6;
     */
    CAPTCHA_FAILED = 6,
    /**
     * @generated from enum value: ERROR_REASON_RATE_LIMITED = 7;
     */
    RATE_LIMITED = 7,
    /**
     * The address's domain is blocked, not on the allowlist, or disposable.
     *
     * @generated from enum value: ERROR_REASON_EMAIL_NOT_ALLOWED = 8;
     */
    EMAIL_NOT_ALLOWED = 8,
    /**
     * The address bounced or complained before and is on the suppression list.
     *
     * @generated from enum value: ERROR_REASON_EMAIL_SUPPRESSED = 9;
     */
    EMAIL_SUPPRESSED = 9,
    /**
     * @generated from enum value: ERROR_REASON_EMAIL_INVALID = 10;
     */
    EMAIL_INVALID = 10,
    /**
     * @generated from enum value: ERROR_REASON_SIGN_UPS_DISABLED = 11;
     */
    SIGN_UPS_DISABLED = 11,
    /**
     * @generated from enum value: ERROR_REASON_USER_BLOCKED = 12;
     */
    USER_BLOCKED = 12,
    /**
     * @generated from enum value: ERROR_REASON_CHALLENGE_EXPIRED = 13;
     */
    CHALLENGE_EXPIRED = 13,
    /**
     * @generated from enum value: ERROR_REASON_CHALLENGE_ALREADY_VERIFIED = 14;
     */
    CHALLENGE_ALREADY_VERIFIED = 14,
    /**
     * @generated from enum value: ERROR_REASON_CHALLENGE_FAILED = 15;
     */
    CHALLENGE_FAILED = 15,
    /**
     * @generated from enum value: ERROR_REASON_CODE_INCORRECT = 16;
     */
    CODE_INCORRECT = 16,
    /**
     * @generated from enum value: ERROR_REASON_LINK_TOKEN_INVALID = 17;
     */
    LINK_TOKEN_INVALID = 17,
    /**
     * @generated from enum value: ERROR_REASON_REFRESH_TOKEN_INVALID = 18;
     */
    REFRESH_TOKEN_INVALID = 18,
    /**
     * @generated from enum value: ERROR_REASON_REFRESH_TOKEN_REUSED = 19;
     */
    REFRESH_TOKEN_REUSED = 19,
    /**
     * @generated from enum value: ERROR_REASON_SESSION_REVOKED = 20;
     */
    SESSION_REVOKED = 20,
    /**
     * @generated from enum value: ERROR_REASON_SESSION_EXPIRED = 21;
     */
    SESSION_EXPIRED = 21,
    /**
     * @generated from enum value: ERROR_REASON_ACCESS_TOKEN_INVALID = 22;
     */
    ACCESS_TOKEN_INVALID = 22,
    /**
     * @generated from enum value: ERROR_REASON_EMAIL_PROVIDER_NOT_CONFIGURED = 23;
     */
    EMAIL_PROVIDER_NOT_CONFIGURED = 23,
    /**
     * @generated from enum value: ERROR_REASON_EMAIL_SEND_FAILED = 24;
     */
    EMAIL_SEND_FAILED = 24,
    /**
     * @generated from enum value: ERROR_REASON_NOT_FOUND = 25;
     */
    NOT_FOUND = 25,
    /**
     * @generated from enum value: ERROR_REASON_ALREADY_EXISTS = 26;
     */
    ALREADY_EXISTS = 26,
    /**
     * @generated from enum value: ERROR_REASON_INVALID_ARGUMENT = 27;
     */
    INVALID_ARGUMENT = 27,
    /**
     * @generated from enum value: ERROR_REASON_PERMISSION_DENIED = 28;
     */
    PERMISSION_DENIED = 28,
    /**
     * @generated from enum value: ERROR_REASON_UNAUTHENTICATED = 29;
     */
    UNAUTHENTICATED = 29,
    /**
     * Flows.
     *
     * @generated from enum value: ERROR_REASON_FLOW_TOKEN_INVALID = 30;
     */
    FLOW_TOKEN_INVALID = 30,
    /**
     * @generated from enum value: ERROR_REASON_FLOW_EXPIRED = 31;
     */
    FLOW_EXPIRED = 31,
    /**
     * @generated from enum value: ERROR_REASON_FLOW_COMPLETED = 32;
     */
    FLOW_COMPLETED = 32,
    /**
     * Too many failed submissions; start a new flow.
     *
     * @generated from enum value: ERROR_REASON_FLOW_FAILED = 33;
     */
    FLOW_FAILED = 33,
    /**
     * The input is not accepted at the flow's step; metadata `step` names it.
     *
     * @generated from enum value: ERROR_REASON_FLOW_STEP_INVALID = 34;
     */
    FLOW_STEP_INVALID = 34,
    /**
     * The project's policy does not enable this method; metadata `factor`.
     *
     * @generated from enum value: ERROR_REASON_FACTOR_NOT_ENABLED = 35;
     */
    FACTOR_NOT_ENABLED = 35,
    /**
     * Passwords.
     *
     * @generated from enum value: ERROR_REASON_PASSWORD_INCORRECT = 36;
     */
    PASSWORD_INCORRECT = 36,
    /**
     * Metadata `rule`: min_length, max_length, character, common, repetitive, context.
     *
     * @generated from enum value: ERROR_REASON_PASSWORD_TOO_WEAK = 37;
     */
    PASSWORD_TOO_WEAK = 37,
    /**
     * @generated from enum value: ERROR_REASON_PASSWORD_BREACHED = 38;
     */
    PASSWORD_BREACHED = 38,
    /**
     * @generated from enum value: ERROR_REASON_PASSWORD_NOT_SET = 39;
     */
    PASSWORD_NOT_SET = 39,
    /**
     * @generated from enum value: ERROR_REASON_PASSWORD_HASH_UNSUPPORTED = 40;
     */
    PASSWORD_HASH_UNSUPPORTED = 40,
    /**
     * A failed-attempt throttle holds this factor; RetryInfo gives the wait, absent at the hard limit.
     *
     * @generated from enum value: ERROR_REASON_TOO_MANY_ATTEMPTS = 41;
     */
    TOO_MANY_ATTEMPTS = 41,
    /**
     * Second factors.
     *
     * @generated from enum value: ERROR_REASON_TOTP_INCORRECT = 42;
     */
    TOTP_INCORRECT = 42,
    /**
     * @generated from enum value: ERROR_REASON_TOTP_NOT_ENROLLED = 43;
     */
    TOTP_NOT_ENROLLED = 43,
    /**
     * @generated from enum value: ERROR_REASON_TOTP_ENROLLMENT_EXPIRED = 44;
     */
    TOTP_ENROLLMENT_EXPIRED = 44,
    /**
     * @generated from enum value: ERROR_REASON_RECOVERY_CODE_INCORRECT = 45;
     */
    RECOVERY_CODE_INCORRECT = 45,
    /**
     * Passkeys.
     *
     * @generated from enum value: ERROR_REASON_PASSKEY_INVALID = 46;
     */
    PASSKEY_INVALID = 46,
    /**
     * @generated from enum value: ERROR_REASON_PASSKEY_REGISTRATION_INVALID = 47;
     */
    PASSKEY_REGISTRATION_INVALID = 47,
    /**
     * @generated from enum value: ERROR_REASON_PASSKEY_ALREADY_REGISTERED = 48;
     */
    PASSKEY_ALREADY_REGISTERED = 48,
    /**
     * @generated from enum value: ERROR_REASON_PASSKEY_ORIGIN_NOT_ALLOWED = 49;
     */
    PASSKEY_ORIGIN_NOT_ALLOWED = 49,
    /**
     * The RP ID is not a registrable suffix of the instance host or of an allowed origin.
     *
     * @generated from enum value: ERROR_REASON_PASSKEY_RP_ID_INVALID = 50;
     */
    PASSKEY_RP_ID_INVALID = 50,
    /**
     * Changing the RP ID would orphan registered passkeys; metadata `passkeys`.
     *
     * @generated from enum value: ERROR_REASON_PASSKEY_RP_ID_IN_USE = 51;
     */
    PASSKEY_RP_ID_IN_USE = 51,
    /**
     * Social.
     * The provider refused or failed; metadata `provider`, `provider_error`.
     *
     * @generated from enum value: ERROR_REASON_SOCIAL_PROVIDER_ERROR = 52;
     */
    SOCIAL_PROVIDER_ERROR = 52,
    /**
     * @generated from enum value: ERROR_REASON_SOCIAL_STATE_INVALID = 53;
     */
    SOCIAL_STATE_INVALID = 53,
    /**
     * @generated from enum value: ERROR_REASON_SOCIAL_RESULT_INVALID = 54;
     */
    SOCIAL_RESULT_INVALID = 54,
    /**
     * @generated from enum value: ERROR_REASON_SOCIAL_EMAIL_MISSING = 55;
     */
    SOCIAL_EMAIL_MISSING = 55,
    /**
     * @generated from enum value: ERROR_REASON_SOCIAL_IDENTITY_IN_USE = 56;
     */
    SOCIAL_IDENTITY_IN_USE = 56,
    /**
     * Discovery or keys could not be fetched from the issuer, or it is a private address.
     *
     * @generated from enum value: ERROR_REASON_SOCIAL_ISSUER_INVALID = 57;
     */
    SOCIAL_ISSUER_INVALID = 57,
    /**
     * Addresses.
     *
     * @generated from enum value: ERROR_REASON_EMAIL_ALREADY_IN_USE = 58;
     */
    EMAIL_ALREADY_IN_USE = 58,
    /**
     * @generated from enum value: ERROR_REASON_PRIMARY_EMAIL_REQUIRED = 60;
     */
    PRIMARY_EMAIL_REQUIRED = 60,
    /**
     * A user has, or would have, more than one address; metadata `users` counts them when the policy is refused.
     *
     * @generated from enum value: ERROR_REASON_ONE_EMAIL_PER_USER = 59;
     */
    ONE_EMAIL_PER_USER = 59,
    /**
     * Removing it would leave the user no way to sign in.
     *
     * @generated from enum value: ERROR_REASON_LAST_SIGN_IN_METHOD = 61;
     */
    LAST_SIGN_IN_METHOD = 61,
    /**
     * Metadata `required_aal`, `max_age_seconds`: run a REAUTHENTICATE flow, then retry.
     *
     * @generated from enum value: ERROR_REASON_REAUTHENTICATION_REQUIRED = 62;
     */
    REAUTHENTICATION_REQUIRED = 62,
    /**
     * A fixed cap on rows or token size; metadata `limit`, `max`.
     *
     * @generated from enum value: ERROR_REASON_LIMIT_REACHED = 63;
     */
    LIMIT_REACHED = 63,
    /**
     * @generated from enum value: ERROR_REASON_CUSTOM_CLAIM_RESERVED = 64;
     */
    CUSTOM_CLAIM_RESERVED = 64,
    /**
     * @generated from enum value: ERROR_REASON_GROUP_IN_USE = 65;
     */
    GROUP_IN_USE = 65,
    /**
     * Management API tokens.
     *
     * @generated from enum value: ERROR_REASON_TOKEN_INVALID = 66;
     */
    TOKEN_INVALID = 66,
    /**
     * @generated from enum value: ERROR_REASON_TOKEN_READ_ONLY = 67;
     */
    TOKEN_READ_ONLY = 67,
    /**
     * @generated from enum value: ERROR_REASON_INVITATION_URI_NOT_ALLOWED = 68;
     */
    INVITATION_URI_NOT_ALLOWED = 68,
    /**
     * OpenID Connect: also sent as `error_reason` beside the standard `error`.
     *
     * @generated from enum value: ERROR_REASON_OIDC_CLIENT_UNKNOWN = 69;
     */
    OIDC_CLIENT_UNKNOWN = 69,
    /**
     * @generated from enum value: ERROR_REASON_OIDC_REDIRECT_URI_MISMATCH = 70;
     */
    OIDC_REDIRECT_URI_MISMATCH = 70,
    /**
     * @generated from enum value: ERROR_REASON_OIDC_RESPONSE_TYPE_UNSUPPORTED = 71;
     */
    OIDC_RESPONSE_TYPE_UNSUPPORTED = 71,
    /**
     * @generated from enum value: ERROR_REASON_OIDC_RESPONSE_MODE_UNSUPPORTED = 72;
     */
    OIDC_RESPONSE_MODE_UNSUPPORTED = 72,
    /**
     * @generated from enum value: ERROR_REASON_OIDC_SCOPE_INVALID = 73;
     */
    OIDC_SCOPE_INVALID = 73,
    /**
     * @generated from enum value: ERROR_REASON_OIDC_PKCE_REQUIRED = 74;
     */
    OIDC_PKCE_REQUIRED = 74,
    /**
     * @generated from enum value: ERROR_REASON_OIDC_PKCE_VERIFIER_MISMATCH = 75;
     */
    OIDC_PKCE_VERIFIER_MISMATCH = 75,
    /**
     * @generated from enum value: ERROR_REASON_OIDC_CODE_INVALID = 76;
     */
    OIDC_CODE_INVALID = 76,
    /**
     * @generated from enum value: ERROR_REASON_OIDC_CLIENT_AUTH_FAILED = 77;
     */
    OIDC_CLIENT_AUTH_FAILED = 77,
    /**
     * @generated from enum value: ERROR_REASON_OIDC_GRANT_CLIENT_MISMATCH = 78;
     */
    OIDC_GRANT_CLIENT_MISMATCH = 78,
    /**
     * @generated from enum value: ERROR_REASON_OIDC_LOGIN_REQUIRED = 79;
     */
    OIDC_LOGIN_REQUIRED = 79,
    /**
     * @generated from enum value: ERROR_REASON_OIDC_ACCESS_DENIED = 80;
     */
    OIDC_ACCESS_DENIED = 80,
    /**
     * @generated from enum value: ERROR_REASON_OIDC_POST_LOGOUT_URI_MISMATCH = 81;
     */
    OIDC_POST_LOGOUT_URI_MISMATCH = 81,
    /**
     * @generated from enum value: ERROR_REASON_OIDC_ID_TOKEN_HINT_INVALID = 82;
     */
    OIDC_ID_TOKEN_HINT_INVALID = 82,
    /**
     * @generated from enum value: ERROR_REASON_OIDC_INTROSPECTION_NOT_ALLOWED = 83;
     */
    OIDC_INTROSPECTION_NOT_ALLOWED = 83,
    /**
     * A project keeps at least one owner; an instance at least one admin.
     *
     * @generated from enum value: ERROR_REASON_LAST_OWNER = 84;
     */
    LAST_OWNER = 84,
    /**
     * The resource changed since the `etag` the request carries was read.
     *
     * @generated from enum value: ERROR_REASON_ETAG_MISMATCH = 85;
     */
    ETAG_MISMATCH = 85,
    /**
     * The person must confirm the account before the request continues.
     *
     * @generated from enum value: ERROR_REASON_CONFIRMATION_REQUIRED = 86;
     */
    CONFIRMATION_REQUIRED = 86
}
/**
 * Describes the enum emailauthn.v1.ErrorReason.
 */
export declare const ErrorReasonSchema: GenEnum<ErrorReason>;
