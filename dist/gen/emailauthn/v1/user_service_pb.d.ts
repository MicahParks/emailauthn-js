import type { GenFile, GenMessage, GenService } from "@bufbuild/protobuf/codegenv2";
import type { ErrorReason } from "./error_reason_pb.js";
import type { PasswordHash } from "./password_pb.js";
import type { User } from "./user_pb.js";
import type { FieldMask } from "@bufbuild/protobuf/wkt";
import type { JsonObject, Message } from "@bufbuild/protobuf";
/**
 * Describes the file emailauthn/v1/user_service.proto.
 */
export declare const file_emailauthn_v1_user_service: GenFile;
/**
 * @generated from message emailauthn.v1.GetUserRequest
 */
export type GetUserRequest = Message<"emailauthn.v1.GetUserRequest"> & {
    /**
     * `projects/{project}/users/{user}`. Required.
     *
     * @generated from field: string name = 1;
     */
    name: string;
};
/**
 * Describes the message emailauthn.v1.GetUserRequest.
 * Use `create(GetUserRequestSchema)` to create a new message.
 */
export declare const GetUserRequestSchema: GenMessage<GetUserRequest>;
/**
 * @generated from message emailauthn.v1.GetUserResponse
 */
export type GetUserResponse = Message<"emailauthn.v1.GetUserResponse"> & {
    /**
     * @generated from field: emailauthn.v1.User user = 1;
     */
    user?: User | undefined;
};
/**
 * Describes the message emailauthn.v1.GetUserResponse.
 * Use `create(GetUserResponseSchema)` to create a new message.
 */
export declare const GetUserResponseSchema: GenMessage<GetUserResponse>;
/**
 * @generated from message emailauthn.v1.LookupUserRequest
 */
export type LookupUserRequest = Message<"emailauthn.v1.LookupUserRequest"> & {
    /**
     * Required.
     *
     * @generated from oneof emailauthn.v1.LookupUserRequest.key
     */
    key: {
        /**
         * @generated from field: string email = 1;
         */
        value: string;
        case: "email";
    } | {
        /**
         * @generated from field: string external_id = 2;
         */
        value: string;
        case: "externalId";
    } | {
        case: undefined;
        value?: undefined;
    };
};
/**
 * Describes the message emailauthn.v1.LookupUserRequest.
 * Use `create(LookupUserRequestSchema)` to create a new message.
 */
export declare const LookupUserRequestSchema: GenMessage<LookupUserRequest>;
/**
 * @generated from message emailauthn.v1.LookupUserResponse
 */
export type LookupUserResponse = Message<"emailauthn.v1.LookupUserResponse"> & {
    /**
     * @generated from field: emailauthn.v1.User user = 1;
     */
    user?: User | undefined;
};
/**
 * Describes the message emailauthn.v1.LookupUserResponse.
 * Use `create(LookupUserResponseSchema)` to create a new message.
 */
export declare const LookupUserResponseSchema: GenMessage<LookupUserResponse>;
/**
 * @generated from message emailauthn.v1.ListUsersRequest
 */
export type ListUsersRequest = Message<"emailauthn.v1.ListUsersRequest"> & {
    /**
     * At most 200. Defaults to 50.
     *
     * @generated from field: int32 page_size = 1;
     */
    pageSize: number;
    /**
     * @generated from field: string page_token = 2;
     */
    pageToken: string;
    /**
     * Case-insensitive substring of any address.
     *
     * @generated from field: string email_contains = 3;
     */
    emailContains: string;
    /**
     * `projects/{project}/groups/{group}`: only its group members.
     *
     * @generated from field: string group = 4;
     */
    group: string;
};
/**
 * Describes the message emailauthn.v1.ListUsersRequest.
 * Use `create(ListUsersRequestSchema)` to create a new message.
 */
export declare const ListUsersRequestSchema: GenMessage<ListUsersRequest>;
/**
 * @generated from message emailauthn.v1.ListUsersResponse
 */
export type ListUsersResponse = Message<"emailauthn.v1.ListUsersResponse"> & {
    /**
     * @generated from field: repeated emailauthn.v1.User users = 1;
     */
    users: User[];
    /**
     * @generated from field: string next_page_token = 2;
     */
    nextPageToken: string;
};
/**
 * Describes the message emailauthn.v1.ListUsersResponse.
 * Use `create(ListUsersResponseSchema)` to create a new message.
 */
export declare const ListUsersResponseSchema: GenMessage<ListUsersResponse>;
/**
 * @generated from message emailauthn.v1.CreateUserRequest
 */
export type CreateUserRequest = Message<"emailauthn.v1.CreateUserRequest"> & {
    /**
     * Required. `name`, `email`, and output-only fields are ignored.
     *
     * @generated from field: emailauthn.v1.User user = 1;
     */
    user?: User | undefined;
    /**
     * The primary address. Required.
     *
     * @generated from field: string email = 2;
     */
    email: string;
    /**
     * Marks it verified now. Use when the caller already verified it.
     *
     * @generated from field: bool email_verified = 3;
     */
    emailVerified: boolean;
    /**
     * Emails the user an invitation linking to `invitation_uri`.
     *
     * @generated from field: bool send_invitation = 4;
     */
    sendInvitation: boolean;
    /**
     * Must share an origin with a redirect URI or allowed origin of the project.
     *
     * @generated from field: string invitation_uri = 5;
     */
    invitationUri: string;
    /**
     * `projects/{project}/groups/{group}`, beside the auto-join groups.
     *
     * @generated from field: repeated string groups = 6;
     */
    groups: string[];
    /**
     * AIP-155.
     *
     * @generated from field: string request_id = 7;
     */
    requestId: string;
};
/**
 * Describes the message emailauthn.v1.CreateUserRequest.
 * Use `create(CreateUserRequestSchema)` to create a new message.
 */
export declare const CreateUserRequestSchema: GenMessage<CreateUserRequest>;
/**
 * @generated from message emailauthn.v1.CreateUserResponse
 */
export type CreateUserResponse = Message<"emailauthn.v1.CreateUserResponse"> & {
    /**
     * @generated from field: emailauthn.v1.User user = 1;
     */
    user?: User | undefined;
};
/**
 * Describes the message emailauthn.v1.CreateUserResponse.
 * Use `create(CreateUserResponseSchema)` to create a new message.
 */
export declare const CreateUserResponseSchema: GenMessage<CreateUserResponse>;
/**
 * @generated from message emailauthn.v1.UpdateUserRequest
 */
export type UpdateUserRequest = Message<"emailauthn.v1.UpdateUserRequest"> & {
    /**
     * Required. `name` selects the user.
     *
     * @generated from field: emailauthn.v1.User user = 1;
     */
    user?: User | undefined;
    /**
     * Paths among `display_name`, `external_id`, `metadata`, `custom_claims`, `blocked`. Required.
     *
     * @generated from field: google.protobuf.FieldMask update_mask = 2;
     */
    updateMask?: FieldMask | undefined;
};
/**
 * Describes the message emailauthn.v1.UpdateUserRequest.
 * Use `create(UpdateUserRequestSchema)` to create a new message.
 */
export declare const UpdateUserRequestSchema: GenMessage<UpdateUserRequest>;
/**
 * @generated from message emailauthn.v1.UpdateUserResponse
 */
export type UpdateUserResponse = Message<"emailauthn.v1.UpdateUserResponse"> & {
    /**
     * @generated from field: emailauthn.v1.User user = 1;
     */
    user?: User | undefined;
};
/**
 * Describes the message emailauthn.v1.UpdateUserResponse.
 * Use `create(UpdateUserResponseSchema)` to create a new message.
 */
export declare const UpdateUserResponseSchema: GenMessage<UpdateUserResponse>;
/**
 * @generated from message emailauthn.v1.DeleteUserRequest
 */
export type DeleteUserRequest = Message<"emailauthn.v1.DeleteUserRequest"> & {
    /**
     * `projects/{project}/users/{user}`. Required.
     *
     * @generated from field: string name = 1;
     */
    name: string;
    /**
     * Also redact the user from the security log: their addresses and labels become `[redacted]`, and `detail`, IP addresses, and user agents are cleared on their events (a staff member's own IP address and user agent are kept).
     *
     * @generated from field: bool redact_events = 2;
     */
    redactEvents: boolean;
};
/**
 * Describes the message emailauthn.v1.DeleteUserRequest.
 * Use `create(DeleteUserRequestSchema)` to create a new message.
 */
export declare const DeleteUserRequestSchema: GenMessage<DeleteUserRequest>;
/**
 * @generated from message emailauthn.v1.DeleteUserResponse
 */
export type DeleteUserResponse = Message<"emailauthn.v1.DeleteUserResponse"> & {};
/**
 * Describes the message emailauthn.v1.DeleteUserResponse.
 * Use `create(DeleteUserResponseSchema)` to create a new message.
 */
export declare const DeleteUserResponseSchema: GenMessage<DeleteUserResponse>;
/**
 * @generated from message emailauthn.v1.ImportUsersRequest
 */
export type ImportUsersRequest = Message<"emailauthn.v1.ImportUsersRequest"> & {
    /**
     * 1 to 500. Required.
     *
     * @generated from field: repeated emailauthn.v1.ImportedUser users = 1;
     */
    users: ImportedUser[];
};
/**
 * Describes the message emailauthn.v1.ImportUsersRequest.
 * Use `create(ImportUsersRequestSchema)` to create a new message.
 */
export declare const ImportUsersRequestSchema: GenMessage<ImportUsersRequest>;
/**
 * @generated from message emailauthn.v1.ImportedUser
 */
export type ImportedUser = Message<"emailauthn.v1.ImportedUser"> & {
    /**
     * At least one, exactly one primary. Required.
     *
     * @generated from field: repeated emailauthn.v1.ImportedEmail emails = 1;
     */
    emails: ImportedEmail[];
    /**
     * @generated from field: string external_id = 2;
     */
    externalId: string;
    /**
     * @generated from field: string display_name = 3;
     */
    displayName: string;
    /**
     * @generated from field: google.protobuf.Struct metadata = 4;
     */
    metadata?: JsonObject | undefined;
    /**
     * @generated from field: google.protobuf.Struct custom_claims = 5;
     */
    customClaims?: JsonObject | undefined;
    /**
     * @generated from field: emailauthn.v1.PasswordHash password_hash = 6;
     */
    passwordHash?: PasswordHash | undefined;
    /**
     * @generated from field: bool password_change_required = 7;
     */
    passwordChangeRequired: boolean;
    /**
     * `projects/{project}/groups/{group}`.
     *
     * @generated from field: repeated string groups = 8;
     */
    groups: string[];
    /**
     * @generated from field: bool blocked = 9;
     */
    blocked: boolean;
};
/**
 * Describes the message emailauthn.v1.ImportedUser.
 * Use `create(ImportedUserSchema)` to create a new message.
 */
export declare const ImportedUserSchema: GenMessage<ImportedUser>;
/**
 * @generated from message emailauthn.v1.ImportedEmail
 */
export type ImportedEmail = Message<"emailauthn.v1.ImportedEmail"> & {
    /**
     * Required.
     *
     * @generated from field: string address = 1;
     */
    address: string;
    /**
     * @generated from field: bool verified = 2;
     */
    verified: boolean;
    /**
     * @generated from field: bool primary = 3;
     */
    primary: boolean;
};
/**
 * Describes the message emailauthn.v1.ImportedEmail.
 * Use `create(ImportedEmailSchema)` to create a new message.
 */
export declare const ImportedEmailSchema: GenMessage<ImportedEmail>;
/**
 * @generated from message emailauthn.v1.ImportUsersResponse
 */
export type ImportUsersResponse = Message<"emailauthn.v1.ImportUsersResponse"> & {
    /**
     * One per request entry, in order.
     *
     * @generated from field: repeated emailauthn.v1.ImportUserResult results = 1;
     */
    results: ImportUserResult[];
};
/**
 * Describes the message emailauthn.v1.ImportUsersResponse.
 * Use `create(ImportUsersResponseSchema)` to create a new message.
 */
export declare const ImportUsersResponseSchema: GenMessage<ImportUsersResponse>;
/**
 * @generated from message emailauthn.v1.ImportUserResult
 */
export type ImportUserResult = Message<"emailauthn.v1.ImportUserResult"> & {
    /**
     * Set on success.
     *
     * @generated from field: emailauthn.v1.User user = 1;
     */
    user?: User | undefined;
    /**
     * True when a user already held one of the addresses or the external ID; nothing changed.
     *
     * @generated from field: bool skipped = 2;
     */
    skipped: boolean;
    /**
     * Set on failure, as an error's reason would be.
     *
     * @generated from field: emailauthn.v1.ErrorReason reason = 3;
     */
    reason: ErrorReason;
    /**
     * @generated from field: string message = 4;
     */
    message: string;
};
/**
 * Describes the message emailauthn.v1.ImportUserResult.
 * Use `create(ImportUserResultSchema)` to create a new message.
 */
export declare const ImportUserResultSchema: GenMessage<ImportUserResult>;
/**
 * Manages users.
 *
 * @generated from service emailauthn.v1.UserService
 */
export declare const UserService: GenService<{
    /**
     * Secret key, or a user's access token for its own (without `metadata`). AIP-131.
     *
     * @generated from rpc emailauthn.v1.UserService.GetUser
     */
    getUser: {
        methodKind: "unary";
        input: typeof GetUserRequestSchema;
        output: typeof GetUserResponseSchema;
    };
    /**
     * Finds one user by any of their addresses or by external ID. Secret key only; POST only, the request carries an address. AIP-136.
     *
     * @generated from rpc emailauthn.v1.UserService.LookupUser
     */
    lookupUser: {
        methodKind: "unary";
        input: typeof LookupUserRequestSchema;
        output: typeof LookupUserResponseSchema;
    };
    /**
     * Newest first. Secret key only; POST only, the filter may carry an address. AIP-132.
     *
     * @generated from rpc emailauthn.v1.UserService.ListUsers
     */
    listUsers: {
        methodKind: "unary";
        input: typeof ListUsersRequestSchema;
        output: typeof ListUsersResponseSchema;
    };
    /**
     * Creates a user without a flow. Secret key only. AIP-133.
     *
     * @generated from rpc emailauthn.v1.UserService.CreateUser
     */
    createUser: {
        methodKind: "unary";
        input: typeof CreateUserRequestSchema;
        output: typeof CreateUserResponseSchema;
    };
    /**
     * Secret key; a user's access token may change only its own `display_name`. AIP-134.
     *
     * @generated from rpc emailauthn.v1.UserService.UpdateUser
     */
    updateUser: {
        methodKind: "unary";
        input: typeof UpdateUserRequestSchema;
        output: typeof UpdateUserResponseSchema;
    };
    /**
     * Deletes the user and every credential and session. Secret key only. AIP-135.
     *
     * @generated from rpc emailauthn.v1.UserService.DeleteUser
     */
    deleteUser: {
        methodKind: "unary";
        input: typeof DeleteUserRequestSchema;
        output: typeof DeleteUserResponseSchema;
    };
    /**
     * Creates up to 500 users, with password hashes from another system. Each succeeds or fails alone. Secret key only. AIP-136.
     *
     * @generated from rpc emailauthn.v1.UserService.ImportUsers
     */
    importUsers: {
        methodKind: "unary";
        input: typeof ImportUsersRequestSchema;
        output: typeof ImportUsersResponseSchema;
    };
}>;
