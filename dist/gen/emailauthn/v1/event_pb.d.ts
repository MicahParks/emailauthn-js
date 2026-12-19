import type { GenEnum, GenFile, GenMessage } from "@bufbuild/protobuf/codegenv2";
import type { Session } from "./session_pb.js";
import type { User } from "./user_pb.js";
import type { Timestamp } from "@bufbuild/protobuf/wkt";
import type { JsonObject, Message } from "@bufbuild/protobuf";
/**
 * Describes the file emailauthn/v1/event.proto.
 */
export declare const file_emailauthn_v1_event: GenFile;
/**
 * Who acted, captured as text when the event was written.
 *
 * @generated from message emailauthn.v1.EventActor
 */
export type EventActor = Message<"emailauthn.v1.EventActor"> & {
    /**
     * @generated from field: emailauthn.v1.EventActorKind kind = 1;
     */
    kind: EventActorKind;
    /**
     * The user's, account's, key's, or token's UUID.
     *
     * @generated from field: string id = 2;
     */
    id: string;
    /**
     * An address, or a key's display name and prefix.
     *
     * @generated from field: string label = 3;
     */
    label: string;
    /**
     * The MCP client that acted for an account.
     *
     * @generated from field: string agent = 4;
     */
    agent: string;
};
/**
 * Describes the message emailauthn.v1.EventActor.
 * Use `create(EventActorSchema)` to create a new message.
 */
export declare const EventActorSchema: GenMessage<EventActor>;
/**
 * What was acted on, captured as text.
 *
 * @generated from message emailauthn.v1.EventTarget
 */
export type EventTarget = Message<"emailauthn.v1.EventTarget"> & {
    /**
     * `user`, `session`, `api_key`, `oidc_client`, and so on.
     *
     * @generated from field: string type = 1;
     */
    type: string;
    /**
     * @generated from field: string id = 2;
     */
    id: string;
    /**
     * @generated from field: string label = 3;
     */
    label: string;
    /**
     * Its resource name when it was written.
     *
     * @generated from field: string resource = 4;
     */
    resource: string;
};
/**
 * Describes the message emailauthn.v1.EventTarget.
 * Use `create(EventTargetSchema)` to create a new message.
 */
export declare const EventTargetSchema: GenMessage<EventTarget>;
/**
 * One security event: a webhook body as proto3 JSON, a row of the log, a line of an export.
 *
 * @generated from message emailauthn.v1.Event
 */
export type Event = Message<"emailauthn.v1.Event"> & {
    /**
     * `events/{event}`. Stable across webhook retries.
     *
     * @generated from field: string name = 1;
     */
    name: string;
    /**
     * @generated from field: emailauthn.v1.EventType type = 2;
     */
    type: EventType;
    /**
     * @generated from field: google.protobuf.Timestamp create_time = 3;
     */
    createTime?: Timestamp | undefined;
    /**
     * `projects/{project}`; empty for an instance event.
     *
     * @generated from field: string project = 4;
     */
    project: string;
    /**
     * @generated from field: emailauthn.v1.EventOutcome outcome = 5;
     */
    outcome: EventOutcome;
    /**
     * A failure's ErrorReason without its prefix, lowercased (`code_incorrect`); empty for a success.
     *
     * @generated from field: string reason = 6;
     */
    reason: string;
    /**
     * @generated from field: emailauthn.v1.EventActor actor = 7;
     */
    actor?: EventActor | undefined;
    /**
     * @generated from field: emailauthn.v1.EventTarget target = 8;
     */
    target?: EventTarget | undefined;
    /**
     * The address the event concerns.
     *
     * @generated from field: string email = 9;
     */
    email: string;
    /**
     * `projects/{project}/users/{user}` the event concerns; kept after the user is deleted.
     *
     * @generated from field: string end_user = 10;
     */
    endUser: string;
    /**
     * The user when the event was written, in webhook bodies only, without `emails`, `groups`, or `credentials`.
     *
     * @generated from field: emailauthn.v1.User user = 11;
     */
    user?: User | undefined;
    /**
     * In webhook bodies for session events only.
     *
     * @generated from field: emailauthn.v1.Session session = 12;
     */
    session?: Session | undefined;
    /**
     * @generated from field: string ip_address = 13;
     */
    ipAddress: string;
    /**
     * @generated from field: string user_agent = 14;
     */
    userAgent: string;
    /**
     * The request ID in that request's error details and the instance's log.
     *
     * @generated from field: string request_id = 15;
     */
    requestId: string;
    /**
     * @generated from field: emailauthn.v1.EventSource source = 16;
     */
    source: EventSource;
    /**
     * The OIDC client's ID.
     *
     * @generated from field: string oidc_client_id = 17;
     */
    oidcClientId: string;
    /**
     * Type-specific fields, such as `factor`, `amr`, `aal`, `provider`, `new_device`, `fields`, `cause`. Never a secret.
     *
     * @generated from field: google.protobuf.Struct detail = 18;
     */
    detail?: JsonObject | undefined;
};
/**
 * Describes the message emailauthn.v1.Event.
 * Use `create(EventSchema)` to create a new message.
 */
export declare const EventSchema: GenMessage<Event>;
/**
 * What happened. Webhook endpoints subscribe by type. Each comment is the dotted name sent as the
 * `EmailAuthn-Event` header and stored; the JSON body carries the enum name. The dotted name is the
 * value's name without `EVENT_TYPE_`, lowercased, with a `.` after its resource: the first word,
 * except for the resources of more than one word, `sign_in_policy`, `sign_in`, `api_key`,
 * `email_provider`, `abuse_rules`, `social_provider`, `oidc_client`, `webhook_endpoint`,
 * `signing_key`, `email_message`, `security_events`, `personal_token`, `mcp_connection`, and
 * `encryption_key`, the longest that fits. The management API's ListEventTypes returns every pair.
 *
 * @generated from enum emailauthn.v1.EventType
 */
export declare enum EventType {
    /**
     * @generated from enum value: EVENT_TYPE_UNSPECIFIED = 0;
     */
    UNSPECIFIED = 0,
    /**
     * Sign-in. `sign_in.succeeded`: a flow completed and authenticated a user.
     *
     * @generated from enum value: EVENT_TYPE_SIGN_IN_SUCCEEDED = 1;
     */
    SIGN_IN_SUCCEEDED = 1,
    /**
     * `sign_in.failed`: a factor was presented and refused; `reason` says why, `detail.factor` which.
     *
     * @generated from enum value: EVENT_TYPE_SIGN_IN_FAILED = 2;
     */
    SIGN_IN_FAILED = 2,
    /**
     * `sign_in.blocked`: an abuse rule, a CAPTCHA, or the per-IP limit refused the flow; `detail.factor` says which step.
     *
     * @generated from enum value: EVENT_TYPE_SIGN_IN_BLOCKED = 3;
     */
    SIGN_IN_BLOCKED = 3,
    /**
     * `sign_in.locked`: a failed-attempt throttle engaged.
     *
     * @generated from enum value: EVENT_TYPE_SIGN_IN_LOCKED = 4;
     */
    SIGN_IN_LOCKED = 4,
    /**
     * Email factor. `challenge.created`
     *
     * @generated from enum value: EVENT_TYPE_CHALLENGE_CREATED = 5;
     */
    CHALLENGE_CREATED = 5,
    /**
     * `challenge.verified`
     *
     * @generated from enum value: EVENT_TYPE_CHALLENGE_VERIFIED = 6;
     */
    CHALLENGE_VERIFIED = 6,
    /**
     * `challenge.failed`: every attempt was spent.
     *
     * @generated from enum value: EVENT_TYPE_CHALLENGE_FAILED = 7;
     */
    CHALLENGE_FAILED = 7,
    /**
     * Email delivery. `email.sent`
     *
     * @generated from enum value: EVENT_TYPE_EMAIL_SENT = 8;
     */
    EMAIL_SENT = 8,
    /**
     * `email.delivered`
     *
     * @generated from enum value: EVENT_TYPE_EMAIL_DELIVERED = 9;
     */
    EMAIL_DELIVERED = 9,
    /**
     * `email.bounced`
     *
     * @generated from enum value: EVENT_TYPE_EMAIL_BOUNCED = 10;
     */
    EMAIL_BOUNCED = 10,
    /**
     * `email.complained`
     *
     * @generated from enum value: EVENT_TYPE_EMAIL_COMPLAINED = 11;
     */
    EMAIL_COMPLAINED = 11,
    /**
     * `email.failed`
     *
     * @generated from enum value: EVENT_TYPE_EMAIL_FAILED = 12;
     */
    EMAIL_FAILED = 12,
    /**
     * Users. `user.created`; `detail.source`: sign_in, api, import, social.
     *
     * @generated from enum value: EVENT_TYPE_USER_CREATED = 13;
     */
    USER_CREATED = 13,
    /**
     * `user.updated`; `detail.fields` names what changed.
     *
     * @generated from enum value: EVENT_TYPE_USER_UPDATED = 14;
     */
    USER_UPDATED = 14,
    /**
     * `user.deleted`
     *
     * @generated from enum value: EVENT_TYPE_USER_DELETED = 15;
     */
    USER_DELETED = 15,
    /**
     * `user.blocked`
     *
     * @generated from enum value: EVENT_TYPE_USER_BLOCKED = 16;
     */
    USER_BLOCKED = 16,
    /**
     * `user.unblocked`
     *
     * @generated from enum value: EVENT_TYPE_USER_UNBLOCKED = 17;
     */
    USER_UNBLOCKED = 17,
    /**
     * `user.events_redacted`: a deleted user's events were redacted; `detail.events` counts them.
     *
     * @generated from enum value: EVENT_TYPE_USER_EVENTS_REDACTED = 18;
     */
    USER_EVENTS_REDACTED = 18,
    /**
     * `user.email_added`
     *
     * @generated from enum value: EVENT_TYPE_USER_EMAIL_ADDED = 19;
     */
    USER_EMAIL_ADDED = 19,
    /**
     * `user.email_verified`
     *
     * @generated from enum value: EVENT_TYPE_USER_EMAIL_VERIFIED = 20;
     */
    USER_EMAIL_VERIFIED = 20,
    /**
     * `user.email_removed`
     *
     * @generated from enum value: EVENT_TYPE_USER_EMAIL_REMOVED = 21;
     */
    USER_EMAIL_REMOVED = 21,
    /**
     * `user.primary_email_changed`
     *
     * @generated from enum value: EVENT_TYPE_USER_PRIMARY_EMAIL_CHANGED = 22;
     */
    USER_PRIMARY_EMAIL_CHANGED = 22,
    /**
     * Credentials. `password.set`: by the secret key, an admin, an import, or at sign-up.
     *
     * @generated from enum value: EVENT_TYPE_PASSWORD_SET = 23;
     */
    PASSWORD_SET = 23,
    /**
     * `password.changed`: by the user.
     *
     * @generated from enum value: EVENT_TYPE_PASSWORD_CHANGED = 24;
     */
    PASSWORD_CHANGED = 24,
    /**
     * `password.reset`: by a RESET_PASSWORD flow.
     *
     * @generated from enum value: EVENT_TYPE_PASSWORD_RESET = 25;
     */
    PASSWORD_RESET = 25,
    /**
     * `password.removed`
     *
     * @generated from enum value: EVENT_TYPE_PASSWORD_REMOVED = 26;
     */
    PASSWORD_REMOVED = 26,
    /**
     * `password.change_required`: `detail.cause` required or breached.
     *
     * @generated from enum value: EVENT_TYPE_PASSWORD_CHANGE_REQUIRED = 27;
     */
    PASSWORD_CHANGE_REQUIRED = 27,
    /**
     * `mfa.totp_enrolled`
     *
     * @generated from enum value: EVENT_TYPE_MFA_TOTP_ENROLLED = 28;
     */
    MFA_TOTP_ENROLLED = 28,
    /**
     * `mfa.totp_removed`
     *
     * @generated from enum value: EVENT_TYPE_MFA_TOTP_REMOVED = 29;
     */
    MFA_TOTP_REMOVED = 29,
    /**
     * `mfa.recovery_codes_generated`
     *
     * @generated from enum value: EVENT_TYPE_MFA_RECOVERY_CODES_GENERATED = 30;
     */
    MFA_RECOVERY_CODES_GENERATED = 30,
    /**
     * `mfa.recovery_code_used`
     *
     * @generated from enum value: EVENT_TYPE_MFA_RECOVERY_CODE_USED = 31;
     */
    MFA_RECOVERY_CODE_USED = 31,
    /**
     * `mfa.recovery_codes_removed`: an admin's credential reset deleted them; `detail.count`.
     *
     * @generated from enum value: EVENT_TYPE_MFA_RECOVERY_CODES_REMOVED = 32;
     */
    MFA_RECOVERY_CODES_REMOVED = 32,
    /**
     * `passkey.registered`
     *
     * @generated from enum value: EVENT_TYPE_PASSKEY_REGISTERED = 33;
     */
    PASSKEY_REGISTERED = 33,
    /**
     * `passkey.removed`
     *
     * @generated from enum value: EVENT_TYPE_PASSKEY_REMOVED = 34;
     */
    PASSKEY_REMOVED = 34,
    /**
     * `passkey.sign_count_regressed`: a possible cloned authenticator.
     *
     * @generated from enum value: EVENT_TYPE_PASSKEY_SIGN_COUNT_REGRESSED = 35;
     */
    PASSKEY_SIGN_COUNT_REGRESSED = 35,
    /**
     * `social.linked`
     *
     * @generated from enum value: EVENT_TYPE_SOCIAL_LINKED = 36;
     */
    SOCIAL_LINKED = 36,
    /**
     * `social.unlinked`
     *
     * @generated from enum value: EVENT_TYPE_SOCIAL_UNLINKED = 37;
     */
    SOCIAL_UNLINKED = 37,
    /**
     * Sessions. `session.created`: by a flow or by the OIDC token endpoint; `detail.kind` app or browser.
     *
     * @generated from enum value: EVENT_TYPE_SESSION_CREATED = 38;
     */
    SESSION_CREATED = 38,
    /**
     * `session.revoked`; `detail.cause` as SessionRevokeCause, or `address_proven` when the first emailed proof
     * of an address ended them.
     *
     * @generated from enum value: EVENT_TYPE_SESSION_REVOKED = 39;
     */
    SESSION_REVOKED = 39,
    /**
     * `session.reuse_detected`
     *
     * @generated from enum value: EVENT_TYPE_SESSION_REUSE_DETECTED = 40;
     */
    SESSION_REUSE_DETECTED = 40,
    /**
     * `session.reauthenticated`: a step-up completed.
     *
     * @generated from enum value: EVENT_TYPE_SESSION_REAUTHENTICATED = 41;
     */
    SESSION_REAUTHENTICATED = 41,
    /**
     * Groups. `group.created`
     *
     * @generated from enum value: EVENT_TYPE_GROUP_CREATED = 42;
     */
    GROUP_CREATED = 42,
    /**
     * `group.updated`
     *
     * @generated from enum value: EVENT_TYPE_GROUP_UPDATED = 43;
     */
    GROUP_UPDATED = 43,
    /**
     * `group.deleted`
     *
     * @generated from enum value: EVENT_TYPE_GROUP_DELETED = 44;
     */
    GROUP_DELETED = 44,
    /**
     * `group.member_added`
     *
     * @generated from enum value: EVENT_TYPE_GROUP_MEMBER_ADDED = 45;
     */
    GROUP_MEMBER_ADDED = 45,
    /**
     * `group.member_removed`
     *
     * @generated from enum value: EVENT_TYPE_GROUP_MEMBER_REMOVED = 46;
     */
    GROUP_MEMBER_REMOVED = 46,
    /**
     * OIDC. `oidc.authorize_failed`, written only once the client is known.
     *
     * @generated from enum value: EVENT_TYPE_OIDC_AUTHORIZE_FAILED = 47;
     */
    OIDC_AUTHORIZE_FAILED = 47,
    /**
     * `oidc.token_failed`
     *
     * @generated from enum value: EVENT_TYPE_OIDC_TOKEN_FAILED = 48;
     */
    OIDC_TOKEN_FAILED = 48,
    /**
     * `oidc.access_denied`: outside the client's allowed groups.
     *
     * @generated from enum value: EVENT_TYPE_OIDC_ACCESS_DENIED = 49;
     */
    OIDC_ACCESS_DENIED = 49,
    /**
     * `oidc.logout`
     *
     * @generated from enum value: EVENT_TYPE_OIDC_LOGOUT = 50;
     */
    OIDC_LOGOUT = 50,
    /**
     * Configuration. `project.created`
     *
     * @generated from enum value: EVENT_TYPE_PROJECT_CREATED = 51;
     */
    PROJECT_CREATED = 51,
    /**
     * `project.updated`
     *
     * @generated from enum value: EVENT_TYPE_PROJECT_UPDATED = 52;
     */
    PROJECT_UPDATED = 52,
    /**
     * `project.deleted`
     *
     * @generated from enum value: EVENT_TYPE_PROJECT_DELETED = 53;
     */
    PROJECT_DELETED = 53,
    /**
     * `member.added`
     *
     * @generated from enum value: EVENT_TYPE_MEMBER_ADDED = 54;
     */
    MEMBER_ADDED = 54,
    /**
     * `member.updated`
     *
     * @generated from enum value: EVENT_TYPE_MEMBER_UPDATED = 55;
     */
    MEMBER_UPDATED = 55,
    /**
     * `member.removed`
     *
     * @generated from enum value: EVENT_TYPE_MEMBER_REMOVED = 56;
     */
    MEMBER_REMOVED = 56,
    /**
     * `invitation.created`
     *
     * @generated from enum value: EVENT_TYPE_INVITATION_CREATED = 57;
     */
    INVITATION_CREATED = 57,
    /**
     * `invitation.deleted`
     *
     * @generated from enum value: EVENT_TYPE_INVITATION_DELETED = 58;
     */
    INVITATION_DELETED = 58,
    /**
     * `invitation.accepted`
     *
     * @generated from enum value: EVENT_TYPE_INVITATION_ACCEPTED = 59;
     */
    INVITATION_ACCEPTED = 59,
    /**
     * `api_key.created`
     *
     * @generated from enum value: EVENT_TYPE_API_KEY_CREATED = 60;
     */
    API_KEY_CREATED = 60,
    /**
     * `api_key.revoked`
     *
     * @generated from enum value: EVENT_TYPE_API_KEY_REVOKED = 61;
     */
    API_KEY_REVOKED = 61,
    /**
     * `api_key.updated`: renamed; `detail.fields`.
     *
     * @generated from enum value: EVENT_TYPE_API_KEY_UPDATED = 62;
     */
    API_KEY_UPDATED = 62,
    /**
     * `email_provider.updated`
     *
     * @generated from enum value: EVENT_TYPE_EMAIL_PROVIDER_UPDATED = 63;
     */
    EMAIL_PROVIDER_UPDATED = 63,
    /**
     * `email_provider.deleted`
     *
     * @generated from enum value: EVENT_TYPE_EMAIL_PROVIDER_DELETED = 64;
     */
    EMAIL_PROVIDER_DELETED = 64,
    /**
     * `email_provider.tested`
     *
     * @generated from enum value: EVENT_TYPE_EMAIL_PROVIDER_TESTED = 65;
     */
    EMAIL_PROVIDER_TESTED = 65,
    /**
     * `branding.updated`: branding, logos, or template copy.
     *
     * @generated from enum value: EVENT_TYPE_BRANDING_UPDATED = 66;
     */
    BRANDING_UPDATED = 66,
    /**
     * `sign_in_policy.updated`
     *
     * @generated from enum value: EVENT_TYPE_SIGN_IN_POLICY_UPDATED = 67;
     */
    SIGN_IN_POLICY_UPDATED = 67,
    /**
     * `abuse_rules.updated`
     *
     * @generated from enum value: EVENT_TYPE_ABUSE_RULES_UPDATED = 68;
     */
    ABUSE_RULES_UPDATED = 68,
    /**
     * `social_provider.created`
     *
     * @generated from enum value: EVENT_TYPE_SOCIAL_PROVIDER_CREATED = 69;
     */
    SOCIAL_PROVIDER_CREATED = 69,
    /**
     * `social_provider.updated`
     *
     * @generated from enum value: EVENT_TYPE_SOCIAL_PROVIDER_UPDATED = 70;
     */
    SOCIAL_PROVIDER_UPDATED = 70,
    /**
     * `social_provider.deleted`
     *
     * @generated from enum value: EVENT_TYPE_SOCIAL_PROVIDER_DELETED = 71;
     */
    SOCIAL_PROVIDER_DELETED = 71,
    /**
     * `oidc_client.created`
     *
     * @generated from enum value: EVENT_TYPE_OIDC_CLIENT_CREATED = 72;
     */
    OIDC_CLIENT_CREATED = 72,
    /**
     * `oidc_client.updated`
     *
     * @generated from enum value: EVENT_TYPE_OIDC_CLIENT_UPDATED = 73;
     */
    OIDC_CLIENT_UPDATED = 73,
    /**
     * `oidc_client.deleted`
     *
     * @generated from enum value: EVENT_TYPE_OIDC_CLIENT_DELETED = 74;
     */
    OIDC_CLIENT_DELETED = 74,
    /**
     * `oidc_client.secret_created`
     *
     * @generated from enum value: EVENT_TYPE_OIDC_CLIENT_SECRET_CREATED = 75;
     */
    OIDC_CLIENT_SECRET_CREATED = 75,
    /**
     * `oidc_client.secret_deleted`
     *
     * @generated from enum value: EVENT_TYPE_OIDC_CLIENT_SECRET_DELETED = 76;
     */
    OIDC_CLIENT_SECRET_DELETED = 76,
    /**
     * `webhook_endpoint.created`
     *
     * @generated from enum value: EVENT_TYPE_WEBHOOK_ENDPOINT_CREATED = 77;
     */
    WEBHOOK_ENDPOINT_CREATED = 77,
    /**
     * `webhook_endpoint.updated`
     *
     * @generated from enum value: EVENT_TYPE_WEBHOOK_ENDPOINT_UPDATED = 78;
     */
    WEBHOOK_ENDPOINT_UPDATED = 78,
    /**
     * `webhook_endpoint.deleted`
     *
     * @generated from enum value: EVENT_TYPE_WEBHOOK_ENDPOINT_DELETED = 79;
     */
    WEBHOOK_ENDPOINT_DELETED = 79,
    /**
     * `webhook_endpoint.secret_rotated`
     *
     * @generated from enum value: EVENT_TYPE_WEBHOOK_ENDPOINT_SECRET_ROTATED = 80;
     */
    WEBHOOK_ENDPOINT_SECRET_ROTATED = 80,
    /**
     * `signing_key.rotated`
     *
     * @generated from enum value: EVENT_TYPE_SIGNING_KEY_ROTATED = 81;
     */
    SIGNING_KEY_ROTATED = 81,
    /**
     * `suppression.created`: by hand, or by a permanent bounce or a complaint (`detail.reason`).
     *
     * @generated from enum value: EVENT_TYPE_SUPPRESSION_CREATED = 82;
     */
    SUPPRESSION_CREATED = 82,
    /**
     * `suppression.deleted`
     *
     * @generated from enum value: EVENT_TYPE_SUPPRESSION_DELETED = 83;
     */
    SUPPRESSION_DELETED = 83,
    /**
     * Data access. `users.exported`
     *
     * @generated from enum value: EVENT_TYPE_USERS_EXPORTED = 84;
     */
    USERS_EXPORTED = 84,
    /**
     * `email_message.viewed`: a stored email, its code and link included, was opened.
     *
     * @generated from enum value: EVENT_TYPE_EMAIL_MESSAGE_VIEWED = 85;
     */
    EMAIL_MESSAGE_VIEWED = 85,
    /**
     * `security_events.exported`
     *
     * @generated from enum value: EVENT_TYPE_SECURITY_EVENTS_EXPORTED = 86;
     */
    SECURITY_EVENTS_EXPORTED = 86,
    /**
     * Instance. `account.created`
     *
     * @generated from enum value: EVENT_TYPE_ACCOUNT_CREATED = 87;
     */
    ACCOUNT_CREATED = 87,
    /**
     * `account.updated`
     *
     * @generated from enum value: EVENT_TYPE_ACCOUNT_UPDATED = 88;
     */
    ACCOUNT_UPDATED = 88,
    /**
     * `account.deleted`
     *
     * @generated from enum value: EVENT_TYPE_ACCOUNT_DELETED = 89;
     */
    ACCOUNT_DELETED = 89,
    /**
     * `personal_token.created`
     *
     * @generated from enum value: EVENT_TYPE_PERSONAL_TOKEN_CREATED = 90;
     */
    PERSONAL_TOKEN_CREATED = 90,
    /**
     * `personal_token.revoked`
     *
     * @generated from enum value: EVENT_TYPE_PERSONAL_TOKEN_REVOKED = 91;
     */
    PERSONAL_TOKEN_REVOKED = 91,
    /**
     * `mcp_connection.approved`
     *
     * @generated from enum value: EVENT_TYPE_MCP_CONNECTION_APPROVED = 92;
     */
    MCP_CONNECTION_APPROVED = 92,
    /**
     * `mcp_connection.deleted`
     *
     * @generated from enum value: EVENT_TYPE_MCP_CONNECTION_DELETED = 93;
     */
    MCP_CONNECTION_DELETED = 93,
    /**
     * `instance.started`: `detail.version`, and `detail.previous_version` after an upgrade.
     *
     * @generated from enum value: EVENT_TYPE_INSTANCE_STARTED = 94;
     */
    INSTANCE_STARTED = 94,
    /**
     * `instance.config_changed`: `detail.variables` names what changed, never values.
     *
     * @generated from enum value: EVENT_TYPE_INSTANCE_CONFIG_CHANGED = 95;
     */
    INSTANCE_CONFIG_CHANGED = 95,
    /**
     * `license.changed`: the instance started under another license than at its last start.
     *
     * @generated from enum value: EVENT_TYPE_LICENSE_CHANGED = 96;
     */
    LICENSE_CHANGED = 96,
    /**
     * `encryption_key.forgotten`: `emailauthn forget-key` dropped what a lost key sealed; `detail` counts it.
     *
     * @generated from enum value: EVENT_TYPE_ENCRYPTION_KEY_FORGOTTEN = 97;
     */
    ENCRYPTION_KEY_FORGOTTEN = 97
}
/**
 * Describes the enum emailauthn.v1.EventType.
 */
export declare const EventTypeSchema: GenEnum<EventType>;
/**
 * @generated from enum emailauthn.v1.EventOutcome
 */
export declare enum EventOutcome {
    /**
     * @generated from enum value: EVENT_OUTCOME_UNSPECIFIED = 0;
     */
    UNSPECIFIED = 0,
    /**
     * @generated from enum value: EVENT_OUTCOME_SUCCESS = 1;
     */
    SUCCESS = 1,
    /**
     * @generated from enum value: EVENT_OUTCOME_FAILURE = 2;
     */
    FAILURE = 2
}
/**
 * Describes the enum emailauthn.v1.EventOutcome.
 */
export declare const EventOutcomeSchema: GenEnum<EventOutcome>;
/**
 * @generated from enum emailauthn.v1.EventSource
 */
export declare enum EventSource {
    /**
     * @generated from enum value: EVENT_SOURCE_UNSPECIFIED = 0;
     */
    UNSPECIFIED = 0,
    /**
     * The product API.
     *
     * @generated from enum value: EVENT_SOURCE_API = 1;
     */
    API = 1,
    /**
     * @generated from enum value: EVENT_SOURCE_HOSTED = 2;
     */
    HOSTED = 2,
    /**
     * @generated from enum value: EVENT_SOURCE_DASHBOARD = 3;
     */
    DASHBOARD = 3,
    /**
     * @generated from enum value: EVENT_SOURCE_ADMIN_API = 4;
     */
    ADMIN_API = 4,
    /**
     * @generated from enum value: EVENT_SOURCE_MCP = 5;
     */
    MCP = 5,
    /**
     * The OIDC endpoints.
     *
     * @generated from enum value: EVENT_SOURCE_OIDC = 6;
     */
    OIDC = 6,
    /**
     * The instance itself: boot, the janitor, delivery events.
     *
     * @generated from enum value: EVENT_SOURCE_SYSTEM = 7;
     */
    SYSTEM = 7
}
/**
 * Describes the enum emailauthn.v1.EventSource.
 */
export declare const EventSourceSchema: GenEnum<EventSource>;
/**
 * @generated from enum emailauthn.v1.EventActorKind
 */
export declare enum EventActorKind {
    /**
     * @generated from enum value: EVENT_ACTOR_KIND_UNSPECIFIED = 0;
     */
    UNSPECIFIED = 0,
    /**
     * An end user acting for themselves.
     *
     * @generated from enum value: EVENT_ACTOR_KIND_USER = 1;
     */
    USER = 1,
    /**
     * A dashboard account, through the dashboard or the MCP server.
     *
     * @generated from enum value: EVENT_ACTOR_KIND_ACCOUNT = 2;
     */
    ACCOUNT = 2,
    /**
     * @generated from enum value: EVENT_ACTOR_KIND_API_KEY = 3;
     */
    API_KEY = 3,
    /**
     * @generated from enum value: EVENT_ACTOR_KIND_PERSONAL_TOKEN = 4;
     */
    PERSONAL_TOKEN = 4,
    /**
     * @generated from enum value: EVENT_ACTOR_KIND_BOOTSTRAP_TOKEN = 5;
     */
    BOOTSTRAP_TOKEN = 5,
    /**
     * @generated from enum value: EVENT_ACTOR_KIND_SYSTEM = 6;
     */
    SYSTEM = 6,
    /**
     * Someone not yet identified: a failed sign-in for an unknown address.
     *
     * @generated from enum value: EVENT_ACTOR_KIND_ANONYMOUS = 7;
     */
    ANONYMOUS = 7
}
/**
 * Describes the enum emailauthn.v1.EventActorKind.
 */
export declare const EventActorKindSchema: GenEnum<EventActorKind>;
