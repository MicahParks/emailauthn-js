import type { GenFile, GenMessage, GenService } from "@bufbuild/protobuf/codegenv2";
import type { Session } from "./session_pb.js";
import type { User } from "./user_pb.js";
import type { Timestamp } from "@bufbuild/protobuf/wkt";
import type { Message } from "@bufbuild/protobuf";
/**
 * Describes the file emailauthn/v1/session_service.proto.
 */
export declare const file_emailauthn_v1_session_service: GenFile;
/**
 * @generated from message emailauthn.v1.RefreshSessionRequest
 */
export type RefreshSessionRequest = Message<"emailauthn.v1.RefreshSessionRequest"> & {
    /**
     * Required.
     *
     * @generated from field: string refresh_token = 1;
     */
    refreshToken: string;
    /**
     * Secret key only.
     *
     * @generated from field: string end_user_ip_address = 2;
     */
    endUserIpAddress: string;
    /**
     * @generated from field: string end_user_agent = 3;
     */
    endUserAgent: string;
};
/**
 * Describes the message emailauthn.v1.RefreshSessionRequest.
 * Use `create(RefreshSessionRequestSchema)` to create a new message.
 */
export declare const RefreshSessionRequestSchema: GenMessage<RefreshSessionRequest>;
/**
 * @generated from message emailauthn.v1.RefreshSessionResponse
 */
export type RefreshSessionResponse = Message<"emailauthn.v1.RefreshSessionResponse"> & {
    /**
     * @generated from field: emailauthn.v1.Session session = 1;
     */
    session?: Session | undefined;
    /**
     * @generated from field: string access_token = 2;
     */
    accessToken: string;
    /**
     * @generated from field: google.protobuf.Timestamp access_token_expire_time = 3;
     */
    accessTokenExpireTime?: Timestamp | undefined;
    /**
     * @generated from field: string refresh_token = 4;
     */
    refreshToken: string;
};
/**
 * Describes the message emailauthn.v1.RefreshSessionResponse.
 * Use `create(RefreshSessionResponseSchema)` to create a new message.
 */
export declare const RefreshSessionResponseSchema: GenMessage<RefreshSessionResponse>;
/**
 * @generated from message emailauthn.v1.RevokeSessionRequest
 */
export type RevokeSessionRequest = Message<"emailauthn.v1.RevokeSessionRequest"> & {
    /**
     * Required.
     *
     * @generated from oneof emailauthn.v1.RevokeSessionRequest.target
     */
    target: {
        /**
         * `projects/{project}/users/{user}/sessions/{session}`.
         *
         * @generated from field: string name = 1;
         */
        value: string;
        case: "name";
    } | {
        /**
         * @generated from field: string refresh_token = 2;
         */
        value: string;
        case: "refreshToken";
    } | {
        case: undefined;
        value?: undefined;
    };
    /**
     * Secret key only.
     *
     * @generated from field: string end_user_ip_address = 3;
     */
    endUserIpAddress: string;
    /**
     * @generated from field: string end_user_agent = 4;
     */
    endUserAgent: string;
};
/**
 * Describes the message emailauthn.v1.RevokeSessionRequest.
 * Use `create(RevokeSessionRequestSchema)` to create a new message.
 */
export declare const RevokeSessionRequestSchema: GenMessage<RevokeSessionRequest>;
/**
 * @generated from message emailauthn.v1.RevokeSessionResponse
 */
export type RevokeSessionResponse = Message<"emailauthn.v1.RevokeSessionResponse"> & {
    /**
     * @generated from field: emailauthn.v1.Session session = 1;
     */
    session?: Session | undefined;
};
/**
 * Describes the message emailauthn.v1.RevokeSessionResponse.
 * Use `create(RevokeSessionResponseSchema)` to create a new message.
 */
export declare const RevokeSessionResponseSchema: GenMessage<RevokeSessionResponse>;
/**
 * @generated from message emailauthn.v1.AuthenticateSessionRequest
 */
export type AuthenticateSessionRequest = Message<"emailauthn.v1.AuthenticateSessionRequest"> & {
    /**
     * Required.
     *
     * @generated from field: string access_token = 1;
     */
    accessToken: string;
};
/**
 * Describes the message emailauthn.v1.AuthenticateSessionRequest.
 * Use `create(AuthenticateSessionRequestSchema)` to create a new message.
 */
export declare const AuthenticateSessionRequestSchema: GenMessage<AuthenticateSessionRequest>;
/**
 * @generated from message emailauthn.v1.AuthenticateSessionResponse
 */
export type AuthenticateSessionResponse = Message<"emailauthn.v1.AuthenticateSessionResponse"> & {
    /**
     * @generated from field: emailauthn.v1.Session session = 1;
     */
    session?: Session | undefined;
    /**
     * @generated from field: emailauthn.v1.User user = 2;
     */
    user?: User | undefined;
};
/**
 * Describes the message emailauthn.v1.AuthenticateSessionResponse.
 * Use `create(AuthenticateSessionResponseSchema)` to create a new message.
 */
export declare const AuthenticateSessionResponseSchema: GenMessage<AuthenticateSessionResponse>;
/**
 * @generated from message emailauthn.v1.GetSessionRequest
 */
export type GetSessionRequest = Message<"emailauthn.v1.GetSessionRequest"> & {
    /**
     * `projects/{project}/users/{user}/sessions/{session}`. Required.
     *
     * @generated from field: string name = 1;
     */
    name: string;
};
/**
 * Describes the message emailauthn.v1.GetSessionRequest.
 * Use `create(GetSessionRequestSchema)` to create a new message.
 */
export declare const GetSessionRequestSchema: GenMessage<GetSessionRequest>;
/**
 * @generated from message emailauthn.v1.GetSessionResponse
 */
export type GetSessionResponse = Message<"emailauthn.v1.GetSessionResponse"> & {
    /**
     * @generated from field: emailauthn.v1.Session session = 1;
     */
    session?: Session | undefined;
};
/**
 * Describes the message emailauthn.v1.GetSessionResponse.
 * Use `create(GetSessionResponseSchema)` to create a new message.
 */
export declare const GetSessionResponseSchema: GenMessage<GetSessionResponse>;
/**
 * @generated from message emailauthn.v1.ListSessionsRequest
 */
export type ListSessionsRequest = Message<"emailauthn.v1.ListSessionsRequest"> & {
    /**
     * `projects/{project}/users/{user}`. Required.
     *
     * @generated from field: string parent = 1;
     */
    parent: string;
    /**
     * At most 200. Defaults to 50.
     *
     * @generated from field: int32 page_size = 2;
     */
    pageSize: number;
    /**
     * @generated from field: string page_token = 3;
     */
    pageToken: string;
    /**
     * Include revoked and expired sessions.
     *
     * @generated from field: bool show_inactive = 4;
     */
    showInactive: boolean;
};
/**
 * Describes the message emailauthn.v1.ListSessionsRequest.
 * Use `create(ListSessionsRequestSchema)` to create a new message.
 */
export declare const ListSessionsRequestSchema: GenMessage<ListSessionsRequest>;
/**
 * @generated from message emailauthn.v1.ListSessionsResponse
 */
export type ListSessionsResponse = Message<"emailauthn.v1.ListSessionsResponse"> & {
    /**
     * @generated from field: repeated emailauthn.v1.Session sessions = 1;
     */
    sessions: Session[];
    /**
     * @generated from field: string next_page_token = 2;
     */
    nextPageToken: string;
};
/**
 * Describes the message emailauthn.v1.ListSessionsResponse.
 * Use `create(ListSessionsResponseSchema)` to create a new message.
 */
export declare const ListSessionsResponseSchema: GenMessage<ListSessionsResponse>;
/**
 * @generated from message emailauthn.v1.RevokeUserSessionsRequest
 */
export type RevokeUserSessionsRequest = Message<"emailauthn.v1.RevokeUserSessionsRequest"> & {
    /**
     * `projects/{project}/users/{user}`. Required.
     *
     * @generated from field: string user = 1;
     */
    user: string;
    /**
     * Keep the session of the access token that made the request ("sign out other devices"). User callers only.
     *
     * @generated from field: bool keep_current = 2;
     */
    keepCurrent: boolean;
    /**
     * Secret key only.
     *
     * @generated from field: string end_user_ip_address = 3;
     */
    endUserIpAddress: string;
    /**
     * @generated from field: string end_user_agent = 4;
     */
    endUserAgent: string;
};
/**
 * Describes the message emailauthn.v1.RevokeUserSessionsRequest.
 * Use `create(RevokeUserSessionsRequestSchema)` to create a new message.
 */
export declare const RevokeUserSessionsRequestSchema: GenMessage<RevokeUserSessionsRequest>;
/**
 * @generated from message emailauthn.v1.RevokeUserSessionsResponse
 */
export type RevokeUserSessionsResponse = Message<"emailauthn.v1.RevokeUserSessionsResponse"> & {
    /**
     * @generated from field: int32 revoked_count = 1;
     */
    revokedCount: number;
};
/**
 * Describes the message emailauthn.v1.RevokeUserSessionsResponse.
 * Use `create(RevokeUserSessionsResponseSchema)` to create a new message.
 */
export declare const RevokeUserSessionsResponseSchema: GenMessage<RevokeUserSessionsResponse>;
/**
 * Refreshes, inspects, and revokes sessions.
 *
 * @generated from service emailauthn.v1.SessionService
 */
export declare const SessionService: GenService<{
    /**
     * Trades a refresh token for new tokens; a spent refresh token revokes the session. Secret or publishable key. AIP-136.
     *
     * @generated from rpc emailauthn.v1.SessionService.RefreshSession
     */
    refreshSession: {
        methodKind: "unary";
        input: typeof RefreshSessionRequestSchema;
        output: typeof RefreshSessionResponseSchema;
    };
    /**
     * Publishable key by refresh token; secret key by name; a user's access token for its own sessions. AIP-136.
     *
     * @generated from rpc emailauthn.v1.SessionService.RevokeSession
     */
    revokeSession: {
        methodKind: "unary";
        input: typeof RevokeSessionRequestSchema;
        output: typeof RevokeSessionResponseSchema;
    };
    /**
     * Verifies an access token and that its session is live. Secret key only; not NO_SIDE_EFFECTS because the request carries the token. AIP-136.
     *
     * @generated from rpc emailauthn.v1.SessionService.AuthenticateSession
     */
    authenticateSession: {
        methodKind: "unary";
        input: typeof AuthenticateSessionRequestSchema;
        output: typeof AuthenticateSessionResponseSchema;
    };
    /**
     * Secret key, or a user's access token for its own. AIP-131.
     *
     * @generated from rpc emailauthn.v1.SessionService.GetSession
     */
    getSession: {
        methodKind: "unary";
        input: typeof GetSessionRequestSchema;
        output: typeof GetSessionResponseSchema;
    };
    /**
     * Newest first. Secret key, or a user's access token for its own. AIP-132.
     *
     * @generated from rpc emailauthn.v1.SessionService.ListSessions
     */
    listSessions: {
        methodKind: "unary";
        input: typeof ListSessionsRequestSchema;
        output: typeof ListSessionsResponseSchema;
    };
    /**
     * Revokes every session and browser session of one user. Secret key, or a user's access token for its own. AIP-136.
     *
     * @generated from rpc emailauthn.v1.SessionService.RevokeUserSessions
     */
    revokeUserSessions: {
        methodKind: "unary";
        input: typeof RevokeUserSessionsRequestSchema;
        output: typeof RevokeUserSessionsResponseSchema;
    };
}>;
