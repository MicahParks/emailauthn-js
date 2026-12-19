import type { GenEnum, GenFile, GenMessage } from "@bufbuild/protobuf/codegenv2";
import type { EmailDelivery, EmailPreset } from "./email_pb.js";
import type { Session } from "./session_pb.js";
import type { User } from "./user_pb.js";
import type { Empty, Timestamp } from "@bufbuild/protobuf/wkt";
import type { Message } from "@bufbuild/protobuf";
/**
 * Describes the file emailauthn/v1/flow.proto.
 */
export declare const file_emailauthn_v1_flow: GenFile;
/**
 * One sign-in, step-up, address verification, password reset, or identity link in progress. 30 minutes.
 *
 * @generated from message emailauthn.v1.Flow
 */
export type Flow = Message<"emailauthn.v1.Flow"> & {
    /**
     * `projects/{project}/flows/{flow}`. Output only.
     *
     * @generated from field: string name = 1;
     */
    name: string;
    /**
     * SIGN_IN becomes RESET_PASSWORD after `forgot_password`. Output only.
     *
     * @generated from field: emailauthn.v1.FlowIntent intent = 2;
     */
    intent: FlowIntent;
    /**
     * Output only.
     *
     * @generated from field: emailauthn.v1.FlowState state = 3;
     */
    state: FlowState;
    /**
     * Output only.
     *
     * @generated from field: emailauthn.v1.FlowStep step = 4;
     */
    step: FlowStep;
    /**
     * Output only.
     *
     * @generated from field: google.protobuf.Timestamp create_time = 5;
     */
    createTime?: Timestamp | undefined;
    /**
     * Output only.
     *
     * @generated from field: google.protobuf.Timestamp expire_time = 6;
     */
    expireTime?: Timestamp | undefined;
    /**
     * The address entered at IDENTIFY or being verified, echoed. Never says whether it has a user. Output only.
     *
     * @generated from field: string email = 7;
     */
    email: string;
    /**
     * What the client may submit now. Before a first factor this follows the project's policy alone, never the user. Output only.
     *
     * @generated from field: repeated emailauthn.v1.AuthFactor factors = 8;
     */
    factors: AuthFactor[];
    /**
     * The current emailed code or link, once one was sent. Output only.
     *
     * @generated from field: emailauthn.v1.FlowEmailChallenge email_challenge = 9;
     */
    emailChallenge?: FlowEmailChallenge | undefined;
    /**
     * `PublicKeyCredentialRequestOptionsJSON` for `navigator.credentials.get()`, with conditional
     * mediation at IDENTIFY. Set when PASSKEY is in `factors`. Output only.
     *
     * @generated from field: string passkey_request_options = 10;
     */
    passkeyRequestOptions: string;
    /**
     * `PublicKeyCredentialCreationOptionsJSON`, after `begin_passkey_registration` at ENROLL. Output only.
     *
     * @generated from field: string passkey_creation_options = 11;
     */
    passkeyCreationOptions: string;
    /**
     * At ENROLL: whether enrolling is required and which factors may be enrolled. Output only.
     *
     * @generated from field: emailauthn.v1.FlowEnrollment enrollment = 12;
     */
    enrollment?: FlowEnrollment | undefined;
    /**
     * The assurance the flow must reach: 2 means a second factor. Output only.
     *
     * @generated from field: int32 required_aal = 13;
     */
    requiredAal: number;
    /**
     * RFC 8176 method references satisfied so far. Output only.
     *
     * @generated from field: repeated string amr = 14;
     */
    amr: string[];
    /**
     * Failed submissions left before the flow fails. Output only.
     *
     * @generated from field: int32 remaining_attempts = 15;
     */
    remainingAttempts: number;
    /**
     * At CONFIRM_EMAIL: the social provider whose identity waits. Output only.
     *
     * @generated from field: string pending_social_provider = 16;
     */
    pendingSocialProvider: string;
    /**
     * At NEW_PASSWORD: why. Output only.
     *
     * @generated from field: emailauthn.v1.PasswordChangeReason password_change_reason = 17;
     */
    passwordChangeReason: PasswordChangeReason;
    /**
     * At NEW_PASSWORD or ENROLL: true when `skip` is accepted. Output only.
     *
     * @generated from field: bool skippable = 18;
     */
    skippable: boolean;
    /**
     * True when the project requires a CAPTCHA and this flow has not passed one. Output only.
     *
     * @generated from field: bool captcha_required = 19;
     */
    captchaRequired: boolean;
    /**
     * Another browser approved the emailed link. Ask the person here to continue as `email` before anything else: the
     * flow's result comes only from a confirmed `collect`. Output only.
     *
     * @generated from field: bool approved_elsewhere = 20;
     */
    approvedElsewhere: boolean;
};
/**
 * Describes the message emailauthn.v1.Flow.
 * Use `create(FlowSchema)` to create a new message.
 */
export declare const FlowSchema: GenMessage<Flow>;
/**
 * @generated from message emailauthn.v1.FlowEmailChallenge
 */
export type FlowEmailChallenge = Message<"emailauthn.v1.FlowEmailChallenge"> & {
    /**
     * @generated from field: emailauthn.v1.EmailPreset preset = 1;
     */
    preset: EmailPreset;
    /**
     * @generated from field: int32 code_length = 2;
     */
    codeLength: number;
    /**
     * @generated from field: google.protobuf.Timestamp expire_time = 3;
     */
    expireTime?: Timestamp | undefined;
    /**
     * Wrong codes left for this email.
     *
     * @generated from field: int32 remaining_attempts = 4;
     */
    remainingAttempts: number;
    /**
     * The earliest a `send_email` may resend.
     *
     * @generated from field: google.protobuf.Timestamp resend_time = 5;
     */
    resendTime?: Timestamp | undefined;
};
/**
 * Describes the message emailauthn.v1.FlowEmailChallenge.
 * Use `create(FlowEmailChallengeSchema)` to create a new message.
 */
export declare const FlowEmailChallengeSchema: GenMessage<FlowEmailChallenge>;
/**
 * @generated from message emailauthn.v1.FlowEnrollment
 */
export type FlowEnrollment = Message<"emailauthn.v1.FlowEnrollment"> & {
    /**
     * @generated from field: bool required = 1;
     */
    required: boolean;
    /**
     * @generated from field: repeated emailauthn.v1.AuthFactor factors = 2;
     */
    factors: AuthFactor[];
};
/**
 * Describes the message emailauthn.v1.FlowEnrollment.
 * Use `create(FlowEnrollmentSchema)` to create a new message.
 */
export declare const FlowEnrollmentSchema: GenMessage<FlowEnrollment>;
/**
 * One submission to a flow. Each member's comment names the steps that accept it.
 *
 * @generated from message emailauthn.v1.FlowInput
 */
export type FlowInput = Message<"emailauthn.v1.FlowInput"> & {
    /**
     * Required.
     *
     * @generated from oneof emailauthn.v1.FlowInput.input
     */
    input: {
        /**
         * IDENTIFY.
         *
         * @generated from field: emailauthn.v1.IdentifyInput identify = 1;
         */
        value: IdentifyInput;
        case: "identify";
    } | {
        /**
         * FIRST_FACTOR, CONFIRM_EMAIL: send or resend the email.
         *
         * @generated from field: emailauthn.v1.SendEmailInput send_email = 2;
         */
        value: SendEmailInput;
        case: "sendEmail";
    } | {
        /**
         * FIRST_FACTOR, CONFIRM_EMAIL.
         *
         * @generated from field: string email_code = 3;
         */
        value: string;
        case: "emailCode";
    } | {
        /**
         * FIRST_FACTOR.
         *
         * @generated from field: string password = 4;
         */
        value: string;
        case: "password";
    } | {
        /**
         * IDENTIFY (discoverable sign-in), FIRST_FACTOR, SECOND_FACTOR: `PublicKeyCredential.toJSON()`.
         *
         * @generated from field: string passkey_assertion = 5;
         */
        value: string;
        case: "passkeyAssertion";
    } | {
        /**
         * IDENTIFY and FIRST_FACTOR of SIGN_IN; FIRST_FACTOR of LINK_IDENTITY. The response carries `authorization_uri`.
         *
         * @generated from field: emailauthn.v1.StartSocialInput start_social = 6;
         */
        value: StartSocialInput;
        case: "startSocial";
    } | {
        /**
         * Any step after `start_social`: the `flow_result` query parameter the return URI received.
         *
         * @generated from field: string social_result = 7;
         */
        value: string;
        case: "socialResult";
    } | {
        /**
         * SECOND_FACTOR.
         *
         * @generated from field: string totp_code = 8;
         */
        value: string;
        case: "totpCode";
    } | {
        /**
         * SECOND_FACTOR.
         *
         * @generated from field: string recovery_code = 9;
         */
        value: string;
        case: "recoveryCode";
    } | {
        /**
         * NEW_PASSWORD.
         *
         * @generated from field: string new_password = 10;
         */
        value: string;
        case: "newPassword";
    } | {
        /**
         * ENROLL. The response carries `totp_enrollment`.
         *
         * @generated from field: google.protobuf.Empty begin_totp_enrollment = 11;
         */
        value: Empty;
        case: "beginTotpEnrollment";
    } | {
        /**
         * ENROLL: a code from the authenticator app.
         *
         * @generated from field: string confirm_totp_enrollment = 12;
         */
        value: string;
        case: "confirmTotpEnrollment";
    } | {
        /**
         * ENROLL. The flow then carries `passkey_creation_options`.
         *
         * @generated from field: google.protobuf.Empty begin_passkey_registration = 13;
         */
        value: Empty;
        case: "beginPasskeyRegistration";
    } | {
        /**
         * ENROLL.
         *
         * @generated from field: emailauthn.v1.PasskeyRegistrationInput passkey_registration = 14;
         */
        value: PasskeyRegistrationInput;
        case: "passkeyRegistration";
    } | {
        /**
         * NEW_PASSWORD or ENROLL when `skippable`.
         *
         * @generated from field: google.protobuf.Empty skip = 15;
         */
        value: Empty;
        case: "skip";
    } | {
        /**
         * IDENTIFY or FIRST_FACTOR before any proof: back to IDENTIFY with another address.
         *
         * @generated from field: google.protobuf.Empty restart = 16;
         */
        value: Empty;
        case: "restart";
    } | {
        /**
         * Any step before DONE.
         *
         * @generated from field: google.protobuf.Empty cancel = 17;
         */
        value: Empty;
        case: "cancel";
    } | {
        /**
         * FIRST_FACTOR of SIGN_IN when PASSWORD is a factor: the flow becomes RESET_PASSWORD in place,
         * keeping its token, and emails the identified address (nothing for an unknown one).
         *
         * @generated from field: google.protobuf.Empty forgot_password = 18;
         */
        value: Empty;
        case: "forgotPassword";
    } | {
        case: undefined;
        value?: undefined;
    };
};
/**
 * Describes the message emailauthn.v1.FlowInput.
 * Use `create(FlowInputSchema)` to create a new message.
 */
export declare const FlowInputSchema: GenMessage<FlowInput>;
/**
 * Takes a DONE flow's result in the browser that started it, when the flow is `approved_elsewhere`.
 * Returned once; a second collect is FAILED_PRECONDITION FLOW_COMPLETED.
 *
 * @generated from message emailauthn.v1.CollectInput
 */
export type CollectInput = Message<"emailauthn.v1.CollectInput"> & {
    /**
     * The person confirmed in this browser that the flow's `email` is theirs. Without it, FAILED_PRECONDITION
     * CONFIRMATION_REQUIRED. Required.
     *
     * @generated from field: bool confirmed = 1;
     */
    confirmed: boolean;
};
/**
 * Describes the message emailauthn.v1.CollectInput.
 * Use `create(CollectInputSchema)` to create a new message.
 */
export declare const CollectInputSchema: GenMessage<CollectInput>;
/**
 * @generated from message emailauthn.v1.IdentifyInput
 */
export type IdentifyInput = Message<"emailauthn.v1.IdentifyInput"> & {
    /**
     * Required.
     *
     * @generated from field: string email = 1;
     */
    email: string;
};
/**
 * Describes the message emailauthn.v1.IdentifyInput.
 * Use `create(IdentifyInputSchema)` to create a new message.
 */
export declare const IdentifyInputSchema: GenMessage<IdentifyInput>;
/**
 * @generated from message emailauthn.v1.SendEmailInput
 */
export type SendEmailInput = Message<"emailauthn.v1.SendEmailInput"> & {
    /**
     * @generated from field: emailauthn.v1.EmailPreset preset = 1;
     */
    preset: EmailPreset;
    /**
     * @generated from field: emailauthn.v1.EmailDelivery delivery = 2;
     */
    delivery: EmailDelivery;
    /**
     * Where the magic link points: a registered redirect URI, defaulting to the project's first. The
     * link is this URI with a `token` query parameter. Ignored by the hosted page and dashboard.
     *
     * @generated from field: string redirect_uri = 3;
     */
    redirectUri: string;
    /**
     * BCP 47. Defaults to the flow's locale.
     *
     * @generated from field: string locale = 4;
     */
    locale: string;
};
/**
 * Describes the message emailauthn.v1.SendEmailInput.
 * Use `create(SendEmailInputSchema)` to create a new message.
 */
export declare const SendEmailInputSchema: GenMessage<SendEmailInput>;
/**
 * @generated from message emailauthn.v1.StartSocialInput
 */
export type StartSocialInput = Message<"emailauthn.v1.StartSocialInput"> & {
    /**
     * The provider's ID, such as `google`. Required.
     *
     * @generated from field: string provider = 1;
     */
    provider: string;
    /**
     * Where the instance returns the browser, with `flow_result` added: a registered redirect URI.
     * Required for the product API; ignored by the hosted page.
     *
     * @generated from field: string return_uri = 2;
     */
    returnUri: string;
};
/**
 * Describes the message emailauthn.v1.StartSocialInput.
 * Use `create(StartSocialInputSchema)` to create a new message.
 */
export declare const StartSocialInputSchema: GenMessage<StartSocialInput>;
/**
 * @generated from message emailauthn.v1.PasskeyRegistrationInput
 */
export type PasskeyRegistrationInput = Message<"emailauthn.v1.PasskeyRegistrationInput"> & {
    /**
     * `PublicKeyCredential.toJSON()` from `navigator.credentials.create()`. Required.
     *
     * @generated from field: string credential = 1;
     */
    credential: string;
    /**
     * Defaults to the authenticator's provider name, such as "iCloud Keychain".
     *
     * @generated from field: string display_name = 2;
     */
    displayName: string;
};
/**
 * Describes the message emailauthn.v1.PasskeyRegistrationInput.
 * Use `create(PasskeyRegistrationInputSchema)` to create a new message.
 */
export declare const PasskeyRegistrationInputSchema: GenMessage<PasskeyRegistrationInput>;
/**
 * A completed sign-in: the user, the session, and its tokens.
 *
 * @generated from message emailauthn.v1.SignInResult
 */
export type SignInResult = Message<"emailauthn.v1.SignInResult"> & {
    /**
     * @generated from field: emailauthn.v1.User user = 1;
     */
    user?: User | undefined;
    /**
     * True when this flow created the user.
     *
     * @generated from field: bool user_created = 2;
     */
    userCreated: boolean;
    /**
     * @generated from field: emailauthn.v1.Session session = 3;
     */
    session?: Session | undefined;
    /**
     * A signed JWT, RFC 9068.
     *
     * @generated from field: string access_token = 4;
     */
    accessToken: string;
    /**
     * @generated from field: google.protobuf.Timestamp access_token_expire_time = 5;
     */
    accessTokenExpireTime?: Timestamp | undefined;
    /**
     * Opaque and single use. Empty after REAUTHENTICATE, which keeps the session's refresh token.
     *
     * @generated from field: string refresh_token = 6;
     */
    refreshToken: string;
};
/**
 * Describes the message emailauthn.v1.SignInResult.
 * Use `create(SignInResultSchema)` to create a new message.
 */
export declare const SignInResultSchema: GenMessage<SignInResult>;
/**
 * Why a flow exists.
 *
 * @generated from enum emailauthn.v1.FlowIntent
 */
export declare enum FlowIntent {
    /**
     * @generated from enum value: FLOW_INTENT_UNSPECIFIED = 0;
     */
    UNSPECIFIED = 0,
    /**
     * Sign in, creating the user when the address is new and sign-ups are on.
     *
     * @generated from enum value: FLOW_INTENT_SIGN_IN = 1;
     */
    SIGN_IN = 1,
    /**
     * Prove again who a signed-in user is; refreshes the session's `auth_time` and assurance.
     *
     * @generated from enum value: FLOW_INTENT_REAUTHENTICATE = 2;
     */
    REAUTHENTICATE = 2,
    /**
     * Prove control of an address to add it to an existing user, or to verify one the user has. Never creates a user.
     *
     * @generated from enum value: FLOW_INTENT_VERIFY_EMAIL = 3;
     */
    VERIFY_EMAIL = 3,
    /**
     * Prove control of an address, then choose a new password. Never creates a user.
     *
     * @generated from enum value: FLOW_INTENT_RESET_PASSWORD = 4;
     */
    RESET_PASSWORD = 4,
    /**
     * Link a social identity to a signed-in user.
     *
     * @generated from enum value: FLOW_INTENT_LINK_IDENTITY = 5;
     */
    LINK_IDENTITY = 5,
    /**
     * Prove control of an address, which then replaces the user's primary address. A user has one open at a time.
     *
     * @generated from enum value: FLOW_INTENT_CHANGE_EMAIL = 6;
     */
    CHANGE_EMAIL = 6
}
/**
 * Describes the enum emailauthn.v1.FlowIntent.
 */
export declare const FlowIntentSchema: GenEnum<FlowIntent>;
/**
 * AIP-216.
 *
 * @generated from enum emailauthn.v1.FlowState
 */
export declare enum FlowState {
    /**
     * @generated from enum value: FLOW_STATE_UNSPECIFIED = 0;
     */
    UNSPECIFIED = 0,
    /**
     * @generated from enum value: FLOW_STATE_ACTIVE = 1;
     */
    ACTIVE = 1,
    /**
     * @generated from enum value: FLOW_STATE_COMPLETED = 2;
     */
    COMPLETED = 2,
    /**
     * Too many failed submissions; start a new flow.
     *
     * @generated from enum value: FLOW_STATE_FAILED = 3;
     */
    FAILED = 3,
    /**
     * @generated from enum value: FLOW_STATE_EXPIRED = 4;
     */
    EXPIRED = 4,
    /**
     * @generated from enum value: FLOW_STATE_CANCELLED = 5;
     */
    CANCELLED = 5
}
/**
 * Describes the enum emailauthn.v1.FlowState.
 */
export declare const FlowStateSchema: GenEnum<FlowState>;
/**
 * What the flow waits for.
 *
 * @generated from enum emailauthn.v1.FlowStep
 */
export declare enum FlowStep {
    /**
     * @generated from enum value: FLOW_STEP_UNSPECIFIED = 0;
     */
    UNSPECIFIED = 0,
    /**
     * An address, a passkey, or a social provider.
     *
     * @generated from enum value: FLOW_STEP_IDENTIFY = 1;
     */
    IDENTIFY = 1,
    /**
     * Proof for the identified address: an emailed code or link, a password, or a passkey.
     *
     * @generated from enum value: FLOW_STEP_FIRST_FACTOR = 2;
     */
    FIRST_FACTOR = 2,
    /**
     * A social identity waits for a code emailed to its address before it links or creates a user.
     *
     * @generated from enum value: FLOW_STEP_CONFIRM_EMAIL = 3;
     */
    CONFIRM_EMAIL = 3,
    /**
     * A second factor: an authenticator code, a recovery code, or a passkey.
     *
     * @generated from enum value: FLOW_STEP_SECOND_FACTOR = 4;
     */
    SECOND_FACTOR = 4,
    /**
     * Enroll a factor. Required when MFA is required and none is enrolled; otherwise an offer `skip` declines.
     *
     * @generated from enum value: FLOW_STEP_ENROLL = 5;
     */
    ENROLL = 5,
    /**
     * A new password: for a reset, at sign-up when the policy asks, or when the stored one must change.
     *
     * @generated from enum value: FLOW_STEP_NEW_PASSWORD = 6;
     */
    NEW_PASSWORD = 6,
    /**
     * @generated from enum value: FLOW_STEP_DONE = 7;
     */
    DONE = 7
}
/**
 * Describes the enum emailauthn.v1.FlowStep.
 */
export declare const FlowStepSchema: GenEnum<FlowStep>;
/**
 * One way to prove identity.
 *
 * @generated from enum emailauthn.v1.AuthFactor
 */
export declare enum AuthFactor {
    /**
     * @generated from enum value: AUTH_FACTOR_UNSPECIFIED = 0;
     */
    UNSPECIFIED = 0,
    /**
     * @generated from enum value: AUTH_FACTOR_EMAIL_CODE = 1;
     */
    EMAIL_CODE = 1,
    /**
     * @generated from enum value: AUTH_FACTOR_EMAIL_LINK = 2;
     */
    EMAIL_LINK = 2,
    /**
     * @generated from enum value: AUTH_FACTOR_PASSWORD = 3;
     */
    PASSWORD = 3,
    /**
     * @generated from enum value: AUTH_FACTOR_PASSKEY = 4;
     */
    PASSKEY = 4,
    /**
     * @generated from enum value: AUTH_FACTOR_SOCIAL = 5;
     */
    SOCIAL = 5,
    /**
     * @generated from enum value: AUTH_FACTOR_TOTP = 6;
     */
    TOTP = 6,
    /**
     * @generated from enum value: AUTH_FACTOR_RECOVERY_CODE = 7;
     */
    RECOVERY_CODE = 7
}
/**
 * Describes the enum emailauthn.v1.AuthFactor.
 */
export declare const AuthFactorSchema: GenEnum<AuthFactor>;
/**
 * Why the flow asks for a new password.
 *
 * @generated from enum emailauthn.v1.PasswordChangeReason
 */
export declare enum PasswordChangeReason {
    /**
     * @generated from enum value: PASSWORD_CHANGE_REASON_UNSPECIFIED = 0;
     */
    UNSPECIFIED = 0,
    /**
     * @generated from enum value: PASSWORD_CHANGE_REASON_RESET = 1;
     */
    RESET = 1,
    /**
     * The policy collects a password from a new user.
     *
     * @generated from enum value: PASSWORD_CHANGE_REASON_SIGN_UP = 2;
     */
    SIGN_UP = 2,
    /**
     * A secret-key caller or an admin required a change.
     *
     * @generated from enum value: PASSWORD_CHANGE_REASON_REQUIRED = 3;
     */
    REQUIRED = 3,
    /**
     * The stored password appeared in a known breach.
     *
     * @generated from enum value: PASSWORD_CHANGE_REASON_BREACHED = 4;
     */
    BREACHED = 4
}
/**
 * Describes the enum emailauthn.v1.PasswordChangeReason.
 */
export declare const PasswordChangeReasonSchema: GenEnum<PasswordChangeReason>;
