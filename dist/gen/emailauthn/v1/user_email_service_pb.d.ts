import type { GenFile, GenMessage, GenService } from "@bufbuild/protobuf/codegenv2";
import type { UserEmail } from "./user_email_pb.js";
import type { Message } from "@bufbuild/protobuf";
/**
 * Describes the file emailauthn/v1/user_email_service.proto.
 */
export declare const file_emailauthn_v1_user_email_service: GenFile;
/**
 * @generated from message emailauthn.v1.ListUserEmailsRequest
 */
export type ListUserEmailsRequest = Message<"emailauthn.v1.ListUserEmailsRequest"> & {
    /**
     * `projects/{project}/users/{user}`. Required.
     *
     * @generated from field: string parent = 1;
     */
    parent: string;
};
/**
 * Describes the message emailauthn.v1.ListUserEmailsRequest.
 * Use `create(ListUserEmailsRequestSchema)` to create a new message.
 */
export declare const ListUserEmailsRequestSchema: GenMessage<ListUserEmailsRequest>;
/**
 * @generated from message emailauthn.v1.ListUserEmailsResponse
 */
export type ListUserEmailsResponse = Message<"emailauthn.v1.ListUserEmailsResponse"> & {
    /**
     * @generated from field: repeated emailauthn.v1.UserEmail user_emails = 1;
     */
    userEmails: UserEmail[];
};
/**
 * Describes the message emailauthn.v1.ListUserEmailsResponse.
 * Use `create(ListUserEmailsResponseSchema)` to create a new message.
 */
export declare const ListUserEmailsResponseSchema: GenMessage<ListUserEmailsResponse>;
/**
 * @generated from message emailauthn.v1.CreateUserEmailRequest
 */
export type CreateUserEmailRequest = Message<"emailauthn.v1.CreateUserEmailRequest"> & {
    /**
     * `projects/{project}/users/{user}`. Required.
     *
     * @generated from field: string parent = 1;
     */
    parent: string;
    /**
     * Added as verified: send only an address you proved yourself. Required.
     *
     * @generated from field: string address = 2;
     */
    address: string;
    /**
     * Make it primary; the old primary stays as another address.
     *
     * @generated from field: bool primary = 3;
     */
    primary: boolean;
};
/**
 * Describes the message emailauthn.v1.CreateUserEmailRequest.
 * Use `create(CreateUserEmailRequestSchema)` to create a new message.
 */
export declare const CreateUserEmailRequestSchema: GenMessage<CreateUserEmailRequest>;
/**
 * @generated from message emailauthn.v1.CreateUserEmailResponse
 */
export type CreateUserEmailResponse = Message<"emailauthn.v1.CreateUserEmailResponse"> & {
    /**
     * @generated from field: emailauthn.v1.UserEmail user_email = 1;
     */
    userEmail?: UserEmail | undefined;
};
/**
 * Describes the message emailauthn.v1.CreateUserEmailResponse.
 * Use `create(CreateUserEmailResponseSchema)` to create a new message.
 */
export declare const CreateUserEmailResponseSchema: GenMessage<CreateUserEmailResponse>;
/**
 * @generated from message emailauthn.v1.ChangeUserEmailRequest
 */
export type ChangeUserEmailRequest = Message<"emailauthn.v1.ChangeUserEmailRequest"> & {
    /**
     * `projects/{project}/users/{user}`. Required.
     *
     * @generated from field: string user = 1;
     */
    user: string;
    /**
     * Stored as verified: send only an address you proved yourself. Required.
     *
     * @generated from field: string address = 2;
     */
    address: string;
};
/**
 * Describes the message emailauthn.v1.ChangeUserEmailRequest.
 * Use `create(ChangeUserEmailRequestSchema)` to create a new message.
 */
export declare const ChangeUserEmailRequestSchema: GenMessage<ChangeUserEmailRequest>;
/**
 * @generated from message emailauthn.v1.ChangeUserEmailResponse
 */
export type ChangeUserEmailResponse = Message<"emailauthn.v1.ChangeUserEmailResponse"> & {
    /**
     * @generated from field: emailauthn.v1.UserEmail user_email = 1;
     */
    userEmail?: UserEmail | undefined;
};
/**
 * Describes the message emailauthn.v1.ChangeUserEmailResponse.
 * Use `create(ChangeUserEmailResponseSchema)` to create a new message.
 */
export declare const ChangeUserEmailResponseSchema: GenMessage<ChangeUserEmailResponse>;
/**
 * @generated from message emailauthn.v1.DeleteUserEmailRequest
 */
export type DeleteUserEmailRequest = Message<"emailauthn.v1.DeleteUserEmailRequest"> & {
    /**
     * `projects/{project}/users/{user}/emails/{user_email}`. Required.
     *
     * @generated from field: string name = 1;
     */
    name: string;
};
/**
 * Describes the message emailauthn.v1.DeleteUserEmailRequest.
 * Use `create(DeleteUserEmailRequestSchema)` to create a new message.
 */
export declare const DeleteUserEmailRequestSchema: GenMessage<DeleteUserEmailRequest>;
/**
 * @generated from message emailauthn.v1.DeleteUserEmailResponse
 */
export type DeleteUserEmailResponse = Message<"emailauthn.v1.DeleteUserEmailResponse"> & {};
/**
 * Describes the message emailauthn.v1.DeleteUserEmailResponse.
 * Use `create(DeleteUserEmailResponseSchema)` to create a new message.
 */
export declare const DeleteUserEmailResponseSchema: GenMessage<DeleteUserEmailResponse>;
/**
 * @generated from message emailauthn.v1.SetPrimaryUserEmailRequest
 */
export type SetPrimaryUserEmailRequest = Message<"emailauthn.v1.SetPrimaryUserEmailRequest"> & {
    /**
     * `projects/{project}/users/{user}/emails/{user_email}`. Required.
     *
     * @generated from field: string name = 1;
     */
    name: string;
};
/**
 * Describes the message emailauthn.v1.SetPrimaryUserEmailRequest.
 * Use `create(SetPrimaryUserEmailRequestSchema)` to create a new message.
 */
export declare const SetPrimaryUserEmailRequestSchema: GenMessage<SetPrimaryUserEmailRequest>;
/**
 * @generated from message emailauthn.v1.SetPrimaryUserEmailResponse
 */
export type SetPrimaryUserEmailResponse = Message<"emailauthn.v1.SetPrimaryUserEmailResponse"> & {
    /**
     * @generated from field: emailauthn.v1.UserEmail user_email = 1;
     */
    userEmail?: UserEmail | undefined;
};
/**
 * Describes the message emailauthn.v1.SetPrimaryUserEmailResponse.
 * Use `create(SetPrimaryUserEmailResponseSchema)` to create a new message.
 */
export declare const SetPrimaryUserEmailResponseSchema: GenMessage<SetPrimaryUserEmailResponse>;
/**
 * A user's addresses. A user proves one with a VERIFY_EMAIL or CHANGE_EMAIL flow; this service lists, asserts, replaces, removes, and promotes.
 *
 * @generated from service emailauthn.v1.UserEmailService
 */
export declare const UserEmailService: GenService<{
    /**
     * Primary first. Secret key, or a user's access token for its own. AIP-132.
     *
     * @generated from rpc emailauthn.v1.UserEmailService.ListUserEmails
     */
    listUserEmails: {
        methodKind: "unary";
        input: typeof ListUserEmailsRequestSchema;
        output: typeof ListUserEmailsResponseSchema;
    };
    /**
     * Adds an address the caller already proved, optionally as the primary. Refused when the project allows one per user. Secret key only. AIP-133.
     *
     * @generated from rpc emailauthn.v1.UserEmailService.CreateUserEmail
     */
    createUserEmail: {
        methodKind: "unary";
        input: typeof CreateUserEmailRequestSchema;
        output: typeof CreateUserEmailResponseSchema;
    };
    /**
     * Replaces the primary address, which is removed, with one the caller already proved, and notifies the old one. Secret key only. AIP-136.
     *
     * @generated from rpc emailauthn.v1.UserEmailService.ChangeUserEmail
     */
    changeUserEmail: {
        methodKind: "unary";
        input: typeof ChangeUserEmailRequestSchema;
        output: typeof ChangeUserEmailResponseSchema;
    };
    /**
     * Never the primary. Secret key, or a user's own after a recent sign-in. AIP-135.
     *
     * @generated from rpc emailauthn.v1.UserEmailService.DeleteUserEmail
     */
    deleteUserEmail: {
        methodKind: "unary";
        input: typeof DeleteUserEmailRequestSchema;
        output: typeof DeleteUserEmailResponseSchema;
    };
    /**
     * Makes a verified address primary and notifies the old one. Secret key, or a user's own after a recent sign-in. AIP-136.
     *
     * @generated from rpc emailauthn.v1.UserEmailService.SetPrimaryUserEmail
     */
    setPrimaryUserEmail: {
        methodKind: "unary";
        input: typeof SetPrimaryUserEmailRequestSchema;
        output: typeof SetPrimaryUserEmailResponseSchema;
    };
}>;
