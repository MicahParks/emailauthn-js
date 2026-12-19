import type { GenEnum, GenFile, GenMessage, GenService } from "@bufbuild/protobuf/codegenv2";
import type { CollectInput, Flow, FlowInput, FlowIntent, SendEmailInput, SignInResult } from "./flow_pb.js";
import type { TotpEnrollment } from "./totp_pb.js";
import type { Timestamp } from "@bufbuild/protobuf/wkt";
import type { Message } from "@bufbuild/protobuf";
/**
 * Describes the file emailauthn/v1/flow_service.proto.
 */
export declare const file_emailauthn_v1_flow_service: GenFile;
/**
 * @generated from message emailauthn.v1.CreateFlowRequest
 */
export type CreateFlowRequest = Message<"emailauthn.v1.CreateFlowRequest"> & {
    /**
     * Required.
     *
     * @generated from field: emailauthn.v1.FlowIntent intent = 1;
     */
    intent: FlowIntent;
    /**
     * Identifies at once, as `identify` would. Required for VERIFY_EMAIL, CHANGE_EMAIL (the new address), and RESET_PASSWORD;
     * refused for REAUTHENTICATE and LINK_IDENTITY.
     *
     * @generated from field: string email = 2;
     */
    email: string;
    /**
     * Sends the email at once with these options. Without it an email goes at once only when email is the
     * only first factor the policy enables, and always for VERIFY_EMAIL, CHANGE_EMAIL, and RESET_PASSWORD.
     *
     * @generated from field: emailauthn.v1.SendEmailInput send_email = 3;
     */
    sendEmail?: SendEmailInput | undefined;
    /**
     * `projects/{project}/users/{user}` for REAUTHENTICATE, VERIFY_EMAIL, CHANGE_EMAIL, and LINK_IDENTITY. Secret key only; an access token implies its own.
     *
     * @generated from field: string user = 4;
     */
    user: string;
    /**
     * `projects/{project}/users/{user}/sessions/{session}` that REAUTHENTICATE refreshes. Secret key only; an access token implies its own.
     *
     * @generated from field: string session = 5;
     */
    session: string;
    /**
     * REAUTHENTICATE: 1 or 2. Defaults to the user's highest: 2 when they have a second factor.
     *
     * @generated from field: int32 min_aal = 6;
     */
    minAal: number;
    /**
     * BCP 47 for emails. Defaults to `en`.
     *
     * @generated from field: string locale = 7;
     */
    locale: string;
    /**
     * The CAPTCHA response when the project requires one. May instead ride on the first AdvanceFlow that sends an email or checks a password.
     *
     * @generated from field: string captcha_token = 8;
     */
    captchaToken: string;
    /**
     * Complete without a session; the result carries only the user. Secret key only.
     *
     * @generated from field: bool skip_session = 9;
     */
    skipSession: boolean;
    /**
     * The end user's IP address (a port, as in Go's `r.RemoteAddr`, is ignored) and agent. Secret key only; other callers use the connection's. Without them nothing is recorded or counted per IP.
     *
     * @generated from field: string end_user_ip_address = 10;
     */
    endUserIpAddress: string;
    /**
     * @generated from field: string end_user_agent = 11;
     */
    endUserAgent: string;
    /**
     * A repeated ID returns the first call's flow and token and sends nothing. Secret key only. AIP-155.
     *
     * @generated from field: string request_id = 12;
     */
    requestId: string;
    /**
     * The client can render an optional ENROLL offer (a passkey after an email sign-in). The components set
     * it; without it the flow offers nothing optional, though a required enrollment still comes.
     *
     * @generated from field: bool offer_enrollment = 13;
     */
    offerEnrollment: boolean;
};
/**
 * Describes the message emailauthn.v1.CreateFlowRequest.
 * Use `create(CreateFlowRequestSchema)` to create a new message.
 */
export declare const CreateFlowRequestSchema: GenMessage<CreateFlowRequest>;
/**
 * @generated from message emailauthn.v1.CreateFlowResponse
 */
export type CreateFlowResponse = Message<"emailauthn.v1.CreateFlowResponse"> & {
    /**
     * @generated from field: emailauthn.v1.Flow flow = 1;
     */
    flow?: Flow | undefined;
    /**
     * Present on every later call for this flow.
     *
     * @generated from field: string flow_token = 2;
     */
    flowToken: string;
    /**
     * Set only for EMAIL_DELIVERY_RETURNED.
     *
     * @generated from field: string code = 3;
     */
    code: string;
    /**
     * @generated from field: string link = 4;
     */
    link: string;
};
/**
 * Describes the message emailauthn.v1.CreateFlowResponse.
 * Use `create(CreateFlowResponseSchema)` to create a new message.
 */
export declare const CreateFlowResponseSchema: GenMessage<CreateFlowResponse>;
/**
 * @generated from message emailauthn.v1.GetFlowRequest
 */
export type GetFlowRequest = Message<"emailauthn.v1.GetFlowRequest"> & {
    /**
     * `projects/{project}/flows/{flow}`. Required.
     *
     * @generated from field: string name = 1;
     */
    name: string;
    /**
     * @generated from field: string flow_token = 2;
     */
    flowToken: string;
};
/**
 * Describes the message emailauthn.v1.GetFlowRequest.
 * Use `create(GetFlowRequestSchema)` to create a new message.
 */
export declare const GetFlowRequestSchema: GenMessage<GetFlowRequest>;
/**
 * @generated from message emailauthn.v1.GetFlowResponse
 */
export type GetFlowResponse = Message<"emailauthn.v1.GetFlowResponse"> & {
    /**
     * @generated from field: emailauthn.v1.Flow flow = 1;
     */
    flow?: Flow | undefined;
};
/**
 * Describes the message emailauthn.v1.GetFlowResponse.
 * Use `create(GetFlowResponseSchema)` to create a new message.
 */
export declare const GetFlowResponseSchema: GenMessage<GetFlowResponse>;
/**
 * @generated from message emailauthn.v1.AdvanceFlowRequest
 */
export type AdvanceFlowRequest = Message<"emailauthn.v1.AdvanceFlowRequest"> & {
    /**
     * `projects/{project}/flows/{flow}`. Required.
     *
     * @generated from field: string name = 1;
     */
    name: string;
    /**
     * Required unless the caller has the secret key.
     *
     * @generated from field: string flow_token = 2;
     */
    flowToken: string;
    /**
     * Required: one input to the current step, or `collect` on a DONE flow.
     *
     * @generated from oneof emailauthn.v1.AdvanceFlowRequest.action
     */
    action: {
        /**
         * @generated from field: emailauthn.v1.FlowInput input = 3;
         */
        value: FlowInput;
        case: "input";
    } | {
        /**
         * @generated from field: emailauthn.v1.CollectInput collect = 4;
         */
        value: CollectInput;
        case: "collect";
    } | {
        case: undefined;
        value?: undefined;
    };
    /**
     * @generated from field: string captcha_token = 5;
     */
    captchaToken: string;
    /**
     * Secret key only.
     *
     * @generated from field: string end_user_ip_address = 6;
     */
    endUserIpAddress: string;
    /**
     * @generated from field: string end_user_agent = 7;
     */
    endUserAgent: string;
};
/**
 * Describes the message emailauthn.v1.AdvanceFlowRequest.
 * Use `create(AdvanceFlowRequestSchema)` to create a new message.
 */
export declare const AdvanceFlowRequestSchema: GenMessage<AdvanceFlowRequest>;
/**
 * @generated from message emailauthn.v1.AdvanceFlowResponse
 */
export type AdvanceFlowResponse = Message<"emailauthn.v1.AdvanceFlowResponse"> & {
    /**
     * @generated from field: emailauthn.v1.Flow flow = 1;
     */
    flow?: Flow | undefined;
    /**
     * Set when the flow reaches DONE, and on `collect`. Returned once.
     *
     * @generated from field: emailauthn.v1.SignInResult result = 2;
     */
    result?: SignInResult | undefined;
    /**
     * Set after `begin_totp_enrollment`.
     *
     * @generated from field: emailauthn.v1.TotpEnrollment totp_enrollment = 3;
     */
    totpEnrollment?: TotpEnrollment | undefined;
    /**
     * Set once, when the user's first second factor is confirmed. Show them now; they are never returned again.
     *
     * @generated from field: repeated string recovery_codes = 4;
     */
    recoveryCodes: string[];
    /**
     * Set after `start_social`: send the browser here.
     *
     * @generated from field: string authorization_uri = 5;
     */
    authorizationUri: string;
    /**
     * Set only for EMAIL_DELIVERY_RETURNED.
     *
     * @generated from field: string code = 6;
     */
    code: string;
    /**
     * @generated from field: string link = 7;
     */
    link: string;
};
/**
 * Describes the message emailauthn.v1.AdvanceFlowResponse.
 * Use `create(AdvanceFlowResponseSchema)` to create a new message.
 */
export declare const AdvanceFlowResponseSchema: GenMessage<AdvanceFlowResponse>;
/**
 * A flow another browser started, shown to the person who opened its link.
 *
 * @generated from message emailauthn.v1.LinkApproval
 */
export type LinkApproval = Message<"emailauthn.v1.LinkApproval"> & {
    /**
     * @generated from field: emailauthn.v1.FlowIntent intent = 1;
     */
    intent: FlowIntent;
    /**
     * The browser that started the flow.
     *
     * @generated from field: string ip_address = 2;
     */
    ipAddress: string;
    /**
     * @generated from field: string user_agent = 3;
     */
    userAgent: string;
    /**
     * @generated from field: google.protobuf.Timestamp create_time = 4;
     */
    createTime?: Timestamp | undefined;
    /**
     * False for REAUTHENTICATE, VERIFY_EMAIL, and CHANGE_EMAIL, which complete only where they started: say to open the
     * link there or type the code.
     *
     * @generated from field: bool approvable = 5;
     */
    approvable: boolean;
};
/**
 * Describes the message emailauthn.v1.LinkApproval.
 * Use `create(LinkApprovalSchema)` to create a new message.
 */
export declare const LinkApprovalSchema: GenMessage<LinkApproval>;
/**
 * @generated from message emailauthn.v1.VerifyEmailLinkRequest
 */
export type VerifyEmailLinkRequest = Message<"emailauthn.v1.VerifyEmailLinkRequest"> & {
    /**
     * The `token` query parameter of the magic link. Required.
     *
     * @generated from field: string link_token = 1;
     */
    linkToken: string;
    /**
     * The token of a flow this browser holds, when it holds one. Publishable key.
     *
     * @generated from field: string flow_token = 2;
     */
    flowToken: string;
    /**
     * `projects/{project}/flows/{flow}` the backend tracks for this browser. Secret key, instead of `flow_token`.
     *
     * @generated from field: string flow = 3;
     */
    flow: string;
    /**
     * @generated from field: emailauthn.v1.LinkDecision decision = 4;
     */
    decision: LinkDecision;
    /**
     * Secret key only.
     *
     * @generated from field: string end_user_ip_address = 5;
     */
    endUserIpAddress: string;
    /**
     * @generated from field: string end_user_agent = 6;
     */
    endUserAgent: string;
};
/**
 * Describes the message emailauthn.v1.VerifyEmailLinkRequest.
 * Use `create(VerifyEmailLinkRequestSchema)` to create a new message.
 */
export declare const VerifyEmailLinkRequestSchema: GenMessage<VerifyEmailLinkRequest>;
/**
 * @generated from message emailauthn.v1.VerifyEmailLinkResponse
 */
export type VerifyEmailLinkResponse = Message<"emailauthn.v1.VerifyEmailLinkResponse"> & {
    /**
     * This browser's flow, when the link was its own.
     *
     * @generated from field: emailauthn.v1.Flow flow = 1;
     */
    flow?: Flow | undefined;
    /**
     * Set when this browser's flow reached DONE.
     *
     * @generated from field: emailauthn.v1.SignInResult result = 2;
     */
    result?: SignInResult | undefined;
    /**
     * Set when the link belongs to another browser's flow and no decision was given.
     *
     * @generated from field: emailauthn.v1.LinkApproval approval = 3;
     */
    approval?: LinkApproval | undefined;
    /**
     * The decision was applied to the other browser's flow.
     *
     * @generated from field: bool decided = 4;
     */
    decided: boolean;
};
/**
 * Describes the message emailauthn.v1.VerifyEmailLinkResponse.
 * Use `create(VerifyEmailLinkResponseSchema)` to create a new message.
 */
export declare const VerifyEmailLinkResponseSchema: GenMessage<VerifyEmailLinkResponse>;
/**
 * What the person holding a link decides about a flow another browser started.
 *
 * @generated from enum emailauthn.v1.LinkDecision
 */
export declare enum LinkDecision {
    /**
     * Show the approval first.
     *
     * @generated from enum value: LINK_DECISION_UNSPECIFIED = 0;
     */
    UNSPECIFIED = 0,
    /**
     * Complete the email factor for the other browser's flow.
     *
     * @generated from enum value: LINK_DECISION_APPROVE = 1;
     */
    APPROVE = 1,
    /**
     * Cancel the other browser's flow.
     *
     * @generated from enum value: LINK_DECISION_DENY = 2;
     */
    DENY = 2
}
/**
 * Describes the enum emailauthn.v1.LinkDecision.
 */
export declare const LinkDecisionSchema: GenEnum<LinkDecision>;
/**
 * Signs users in, steps them up, verifies addresses, resets passwords, and links identities, one step at
 * a time. Every sign-in method is a factor of this one flow.
 *
 * @generated from service emailauthn.v1.FlowService
 */
export declare const FlowService: GenService<{
    /**
     * Starts a flow. Secret or publishable key; a user's access token for REAUTHENTICATE, VERIFY_EMAIL,
     * CHANGE_EMAIL, and LINK_IDENTITY. With a publishable key the response is the same whatever the address. AIP-133.
     *
     * @generated from rpc emailauthn.v1.FlowService.CreateFlow
     */
    createFlow: {
        methodKind: "unary";
        input: typeof CreateFlowRequestSchema;
        output: typeof CreateFlowResponseSchema;
    };
    /**
     * Needs the flow token unless the caller has the secret key; never returns tokens. Not
     * NO_SIDE_EFFECTS because the request carries the token. AIP-131.
     *
     * @generated from rpc emailauthn.v1.FlowService.GetFlow
     */
    getFlow: {
        methodKind: "unary";
        input: typeof GetFlowRequestSchema;
        output: typeof GetFlowResponseSchema;
    };
    /**
     * Submits one input for the current step. AIP-136.
     *
     * @generated from rpc emailauthn.v1.FlowService.AdvanceFlow
     */
    advanceFlow: {
        methodKind: "unary";
        input: typeof AdvanceFlowRequestSchema;
        output: typeof AdvanceFlowResponseSchema;
    };
    /**
     * Verifies a magic link's token. In the browser that started the flow it completes the email factor.
     * In another it spends nothing and returns `approval`, which a second call decides; an approved flow's
     * own browser then takes its result with `collect`. AIP-136.
     *
     * @generated from rpc emailauthn.v1.FlowService.VerifyEmailLink
     */
    verifyEmailLink: {
        methodKind: "unary";
        input: typeof VerifyEmailLinkRequestSchema;
        output: typeof VerifyEmailLinkResponseSchema;
    };
}>;
