import type { GenEnum, GenFile, GenMessage } from "@bufbuild/protobuf/codegenv2";
import type { Timestamp } from "@bufbuild/protobuf/wkt";
import type { Message } from "@bufbuild/protobuf";
/**
 * Describes the file emailauthn/v1/session.proto.
 */
export declare const file_emailauthn_v1_session: GenFile;
/**
 * A signed-in user on one device, kept alive by refreshing.
 *
 * @generated from message emailauthn.v1.Session
 */
export type Session = Message<"emailauthn.v1.Session"> & {
    /**
     * `projects/{project}/users/{user}/sessions/{session}`. Output only.
     *
     * @generated from field: string name = 1;
     */
    name: string;
    /**
     * Output only.
     *
     * @generated from field: google.protobuf.Timestamp create_time = 2;
     */
    createTime?: Timestamp | undefined;
    /**
     * Output only.
     *
     * @generated from field: google.protobuf.Timestamp last_refresh_time = 3;
     */
    lastRefreshTime?: Timestamp | undefined;
    /**
     * Output only.
     *
     * @generated from field: google.protobuf.Timestamp expire_time = 4;
     */
    expireTime?: Timestamp | undefined;
    /**
     * Output only.
     *
     * @generated from field: google.protobuf.Timestamp revoke_time = 5;
     */
    revokeTime?: Timestamp | undefined;
    /**
     * Output only.
     *
     * @generated from field: string ip_address = 6;
     */
    ipAddress: string;
    /**
     * Output only.
     *
     * @generated from field: string user_agent = 7;
     */
    userAgent: string;
    /**
     * RFC 8176 method references of the last authentication: `email`, `pwd`, `otp`, `rec`, `hwk`, `swk`,
     * `user`, `fed`, `mfa`. Output only.
     *
     * @generated from field: repeated string amr = 8;
     */
    amr: string[];
    /**
     * Assurance of the last authentication, 1 or 2. Output only.
     *
     * @generated from field: int32 aal = 9;
     */
    aal: number;
    /**
     * When the user last authenticated on this session, at sign-in or step-up. Output only.
     *
     * @generated from field: google.protobuf.Timestamp auth_time = 10;
     */
    authTime?: Timestamp | undefined;
    /**
     * The OIDC client's ID when the token endpoint created it. Output only.
     *
     * @generated from field: string oidc_client_id = 11;
     */
    oidcClientId: string;
    /**
     * True for the session of the access token that made the request. Output only.
     *
     * @generated from field: bool current = 12;
     */
    current: boolean;
    /**
     * Output only.
     *
     * @generated from field: emailauthn.v1.SessionRevokeCause revoke_cause = 13;
     */
    revokeCause: SessionRevokeCause;
};
/**
 * Describes the message emailauthn.v1.Session.
 * Use `create(SessionSchema)` to create a new message.
 */
export declare const SessionSchema: GenMessage<Session>;
/**
 * @generated from enum emailauthn.v1.SessionRevokeCause
 */
export declare enum SessionRevokeCause {
    /**
     * @generated from enum value: SESSION_REVOKE_CAUSE_UNSPECIFIED = 0;
     */
    UNSPECIFIED = 0,
    /**
     * @generated from enum value: SESSION_REVOKE_CAUSE_SIGN_OUT = 1;
     */
    SIGN_OUT = 1,
    /**
     * The user ended it from another session.
     *
     * @generated from enum value: SESSION_REVOKE_CAUSE_USER = 2;
     */
    USER = 2,
    /**
     * A project member, in the dashboard or the management API.
     *
     * @generated from enum value: SESSION_REVOKE_CAUSE_ADMIN = 3;
     */
    ADMIN = 3,
    /**
     * @generated from enum value: SESSION_REVOKE_CAUSE_PASSWORD_CHANGED = 4;
     */
    PASSWORD_CHANGED = 4,
    /**
     * @generated from enum value: SESSION_REVOKE_CAUSE_USER_BLOCKED = 5;
     */
    USER_BLOCKED = 5,
    /**
     * RP-initiated logout ended its browser session.
     *
     * @generated from enum value: SESSION_REVOKE_CAUSE_LOGOUT = 6;
     */
    LOGOUT = 6,
    /**
     * @generated from enum value: SESSION_REVOKE_CAUSE_REUSE_DETECTED = 7;
     */
    REUSE_DETECTED = 7,
    /**
     * Not written: forgetting an encryption key deletes the sessions it sealed.
     *
     * @generated from enum value: SESSION_REVOKE_CAUSE_KEY_FORGOTTEN = 8;
     */
    KEY_FORGOTTEN = 8,
    /**
     * A secret key.
     *
     * @generated from enum value: SESSION_REVOKE_CAUSE_SECRET_KEY = 9;
     */
    SECRET_KEY = 9
}
/**
 * Describes the enum emailauthn.v1.SessionRevokeCause.
 */
export declare const SessionRevokeCauseSchema: GenEnum<SessionRevokeCause>;
