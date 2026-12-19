import type { GenFile, GenMessage, GenService } from "@bufbuild/protobuf/codegenv2";
import type { PasswordHash } from "./password_pb.js";
import type { User } from "./user_pb.js";
import type { Message } from "@bufbuild/protobuf";
/**
 * Describes the file emailauthn/v1/password_service.proto.
 */
export declare const file_emailauthn_v1_password_service: GenFile;
/**
 * @generated from message emailauthn.v1.SetUserPasswordRequest
 */
export type SetUserPasswordRequest = Message<"emailauthn.v1.SetUserPasswordRequest"> & {
    /**
     * `projects/{project}/users/{user}`. Required.
     *
     * @generated from field: string user = 1;
     */
    user: string;
    /**
     * Required.
     *
     * @generated from oneof emailauthn.v1.SetUserPasswordRequest.secret
     */
    secret: {
        /**
         * Checked against the project's password rules.
         *
         * @generated from field: string password = 2;
         */
        value: string;
        case: "password";
    } | {
        /**
         * Accepted as is: imported hashes skip the rules.
         *
         * @generated from field: emailauthn.v1.PasswordHash password_hash = 3;
         */
        value: PasswordHash;
        case: "passwordHash";
    } | {
        case: undefined;
        value?: undefined;
    };
    /**
     * @generated from field: bool require_change = 4;
     */
    requireChange: boolean;
    /**
     * Revoke every session of the user.
     *
     * @generated from field: bool revoke_sessions = 5;
     */
    revokeSessions: boolean;
};
/**
 * Describes the message emailauthn.v1.SetUserPasswordRequest.
 * Use `create(SetUserPasswordRequestSchema)` to create a new message.
 */
export declare const SetUserPasswordRequestSchema: GenMessage<SetUserPasswordRequest>;
/**
 * @generated from message emailauthn.v1.SetUserPasswordResponse
 */
export type SetUserPasswordResponse = Message<"emailauthn.v1.SetUserPasswordResponse"> & {
    /**
     * @generated from field: emailauthn.v1.User user = 1;
     */
    user?: User | undefined;
};
/**
 * Describes the message emailauthn.v1.SetUserPasswordResponse.
 * Use `create(SetUserPasswordResponseSchema)` to create a new message.
 */
export declare const SetUserPasswordResponseSchema: GenMessage<SetUserPasswordResponse>;
/**
 * @generated from message emailauthn.v1.ChangePasswordRequest
 */
export type ChangePasswordRequest = Message<"emailauthn.v1.ChangePasswordRequest"> & {
    /**
     * `projects/{project}/users/{user}`: the token's own. Required.
     *
     * @generated from field: string user = 1;
     */
    user: string;
    /**
     * Required when a password is set, unless the session authenticated within the reauthentication window.
     *
     * @generated from field: string current_password = 2;
     */
    currentPassword: string;
    /**
     * Required.
     *
     * @generated from field: string new_password = 3;
     */
    newPassword: string;
    /**
     * Revoke the user's other sessions. Recommended.
     *
     * @generated from field: bool revoke_other_sessions = 4;
     */
    revokeOtherSessions: boolean;
};
/**
 * Describes the message emailauthn.v1.ChangePasswordRequest.
 * Use `create(ChangePasswordRequestSchema)` to create a new message.
 */
export declare const ChangePasswordRequestSchema: GenMessage<ChangePasswordRequest>;
/**
 * @generated from message emailauthn.v1.ChangePasswordResponse
 */
export type ChangePasswordResponse = Message<"emailauthn.v1.ChangePasswordResponse"> & {
    /**
     * @generated from field: emailauthn.v1.User user = 1;
     */
    user?: User | undefined;
};
/**
 * Describes the message emailauthn.v1.ChangePasswordResponse.
 * Use `create(ChangePasswordResponseSchema)` to create a new message.
 */
export declare const ChangePasswordResponseSchema: GenMessage<ChangePasswordResponse>;
/**
 * @generated from message emailauthn.v1.DeleteUserPasswordRequest
 */
export type DeleteUserPasswordRequest = Message<"emailauthn.v1.DeleteUserPasswordRequest"> & {
    /**
     * `projects/{project}/users/{user}`. Required.
     *
     * @generated from field: string user = 1;
     */
    user: string;
    /**
     * Remove it even when it is the user's last way in. Secret key only.
     *
     * @generated from field: bool force = 2;
     */
    force: boolean;
};
/**
 * Describes the message emailauthn.v1.DeleteUserPasswordRequest.
 * Use `create(DeleteUserPasswordRequestSchema)` to create a new message.
 */
export declare const DeleteUserPasswordRequestSchema: GenMessage<DeleteUserPasswordRequest>;
/**
 * @generated from message emailauthn.v1.DeleteUserPasswordResponse
 */
export type DeleteUserPasswordResponse = Message<"emailauthn.v1.DeleteUserPasswordResponse"> & {
    /**
     * @generated from field: emailauthn.v1.User user = 1;
     */
    user?: User | undefined;
};
/**
 * Describes the message emailauthn.v1.DeleteUserPasswordResponse.
 * Use `create(DeleteUserPasswordResponseSchema)` to create a new message.
 */
export declare const DeleteUserPasswordResponseSchema: GenMessage<DeleteUserPasswordResponse>;
/**
 * @generated from message emailauthn.v1.RequireUserPasswordChangeRequest
 */
export type RequireUserPasswordChangeRequest = Message<"emailauthn.v1.RequireUserPasswordChangeRequest"> & {
    /**
     * `projects/{project}/users/{user}`. Required.
     *
     * @generated from field: string user = 1;
     */
    user: string;
};
/**
 * Describes the message emailauthn.v1.RequireUserPasswordChangeRequest.
 * Use `create(RequireUserPasswordChangeRequestSchema)` to create a new message.
 */
export declare const RequireUserPasswordChangeRequestSchema: GenMessage<RequireUserPasswordChangeRequest>;
/**
 * @generated from message emailauthn.v1.RequireUserPasswordChangeResponse
 */
export type RequireUserPasswordChangeResponse = Message<"emailauthn.v1.RequireUserPasswordChangeResponse"> & {
    /**
     * @generated from field: emailauthn.v1.User user = 1;
     */
    user?: User | undefined;
};
/**
 * Describes the message emailauthn.v1.RequireUserPasswordChangeResponse.
 * Use `create(RequireUserPasswordChangeResponseSchema)` to create a new message.
 */
export declare const RequireUserPasswordChangeResponseSchema: GenMessage<RequireUserPasswordChangeResponse>;
/**
 * Sets, changes, and removes passwords. A forgotten password is reset with a RESET_PASSWORD flow.
 *
 * @generated from service emailauthn.v1.PasswordService
 */
export declare const PasswordService: GenService<{
    /**
     * Sets a password or imports a hash. Secret key only. AIP-136.
     *
     * @generated from rpc emailauthn.v1.PasswordService.SetUserPassword
     */
    setUserPassword: {
        methodKind: "unary";
        input: typeof SetUserPasswordRequestSchema;
        output: typeof SetUserPasswordResponseSchema;
    };
    /**
     * A user changes their own password. A user's access token only. AIP-136.
     *
     * @generated from rpc emailauthn.v1.PasswordService.ChangePassword
     */
    changePassword: {
        methodKind: "unary";
        input: typeof ChangePasswordRequestSchema;
        output: typeof ChangePasswordResponseSchema;
    };
    /**
     * Secret key, or a user's own after a recent sign-in. AIP-136.
     *
     * @generated from rpc emailauthn.v1.PasswordService.DeleteUserPassword
     */
    deleteUserPassword: {
        methodKind: "unary";
        input: typeof DeleteUserPasswordRequestSchema;
        output: typeof DeleteUserPasswordResponseSchema;
    };
    /**
     * The next sign-in asks for a new password before it completes. Secret key only. AIP-136.
     *
     * @generated from rpc emailauthn.v1.PasswordService.RequireUserPasswordChange
     */
    requireUserPasswordChange: {
        methodKind: "unary";
        input: typeof RequireUserPasswordChangeRequestSchema;
        output: typeof RequireUserPasswordChangeResponseSchema;
    };
}>;
