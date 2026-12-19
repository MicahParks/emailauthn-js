import type { GenFile, GenMessage, GenService } from "@bufbuild/protobuf/codegenv2";
import type { Passkey } from "./passkey_pb.js";
import type { FieldMask } from "@bufbuild/protobuf/wkt";
import type { Message } from "@bufbuild/protobuf";
/**
 * Describes the file emailauthn/v1/passkey_service.proto.
 */
export declare const file_emailauthn_v1_passkey_service: GenFile;
/**
 * @generated from message emailauthn.v1.BeginPasskeyRegistrationRequest
 */
export type BeginPasskeyRegistrationRequest = Message<"emailauthn.v1.BeginPasskeyRegistrationRequest"> & {
    /**
     * `projects/{project}/users/{user}`. Required.
     *
     * @generated from field: string parent = 1;
     */
    parent: string;
};
/**
 * Describes the message emailauthn.v1.BeginPasskeyRegistrationRequest.
 * Use `create(BeginPasskeyRegistrationRequestSchema)` to create a new message.
 */
export declare const BeginPasskeyRegistrationRequestSchema: GenMessage<BeginPasskeyRegistrationRequest>;
/**
 * @generated from message emailauthn.v1.BeginPasskeyRegistrationResponse
 */
export type BeginPasskeyRegistrationResponse = Message<"emailauthn.v1.BeginPasskeyRegistrationResponse"> & {
    /**
     * `projects/{project}/users/{user}/passkeyRegistrations/{passkey_registration}`, five minutes.
     *
     * @generated from field: string registration = 1;
     */
    registration: string;
    /**
     * `PublicKeyCredentialCreationOptionsJSON`.
     *
     * @generated from field: string creation_options = 2;
     */
    creationOptions: string;
};
/**
 * Describes the message emailauthn.v1.BeginPasskeyRegistrationResponse.
 * Use `create(BeginPasskeyRegistrationResponseSchema)` to create a new message.
 */
export declare const BeginPasskeyRegistrationResponseSchema: GenMessage<BeginPasskeyRegistrationResponse>;
/**
 * @generated from message emailauthn.v1.FinishPasskeyRegistrationRequest
 */
export type FinishPasskeyRegistrationRequest = Message<"emailauthn.v1.FinishPasskeyRegistrationRequest"> & {
    /**
     * Required.
     *
     * @generated from field: string registration = 1;
     */
    registration: string;
    /**
     * `PublicKeyCredential.toJSON()`. Required.
     *
     * @generated from field: string credential = 2;
     */
    credential: string;
    /**
     * @generated from field: string display_name = 3;
     */
    displayName: string;
};
/**
 * Describes the message emailauthn.v1.FinishPasskeyRegistrationRequest.
 * Use `create(FinishPasskeyRegistrationRequestSchema)` to create a new message.
 */
export declare const FinishPasskeyRegistrationRequestSchema: GenMessage<FinishPasskeyRegistrationRequest>;
/**
 * @generated from message emailauthn.v1.FinishPasskeyRegistrationResponse
 */
export type FinishPasskeyRegistrationResponse = Message<"emailauthn.v1.FinishPasskeyRegistrationResponse"> & {
    /**
     * @generated from field: emailauthn.v1.Passkey passkey = 1;
     */
    passkey?: Passkey | undefined;
    /**
     * Set when this passkey is the user's first second factor. Shown once.
     *
     * @generated from field: repeated string recovery_codes = 2;
     */
    recoveryCodes: string[];
};
/**
 * Describes the message emailauthn.v1.FinishPasskeyRegistrationResponse.
 * Use `create(FinishPasskeyRegistrationResponseSchema)` to create a new message.
 */
export declare const FinishPasskeyRegistrationResponseSchema: GenMessage<FinishPasskeyRegistrationResponse>;
/**
 * @generated from message emailauthn.v1.ListPasskeysRequest
 */
export type ListPasskeysRequest = Message<"emailauthn.v1.ListPasskeysRequest"> & {
    /**
     * `projects/{project}/users/{user}`. Required.
     *
     * @generated from field: string parent = 1;
     */
    parent: string;
};
/**
 * Describes the message emailauthn.v1.ListPasskeysRequest.
 * Use `create(ListPasskeysRequestSchema)` to create a new message.
 */
export declare const ListPasskeysRequestSchema: GenMessage<ListPasskeysRequest>;
/**
 * @generated from message emailauthn.v1.ListPasskeysResponse
 */
export type ListPasskeysResponse = Message<"emailauthn.v1.ListPasskeysResponse"> & {
    /**
     * @generated from field: repeated emailauthn.v1.Passkey passkeys = 1;
     */
    passkeys: Passkey[];
};
/**
 * Describes the message emailauthn.v1.ListPasskeysResponse.
 * Use `create(ListPasskeysResponseSchema)` to create a new message.
 */
export declare const ListPasskeysResponseSchema: GenMessage<ListPasskeysResponse>;
/**
 * @generated from message emailauthn.v1.UpdatePasskeyRequest
 */
export type UpdatePasskeyRequest = Message<"emailauthn.v1.UpdatePasskeyRequest"> & {
    /**
     * Required.
     *
     * @generated from field: emailauthn.v1.Passkey passkey = 1;
     */
    passkey?: Passkey | undefined;
    /**
     * Paths: `display_name`. Required.
     *
     * @generated from field: google.protobuf.FieldMask update_mask = 2;
     */
    updateMask?: FieldMask | undefined;
};
/**
 * Describes the message emailauthn.v1.UpdatePasskeyRequest.
 * Use `create(UpdatePasskeyRequestSchema)` to create a new message.
 */
export declare const UpdatePasskeyRequestSchema: GenMessage<UpdatePasskeyRequest>;
/**
 * @generated from message emailauthn.v1.UpdatePasskeyResponse
 */
export type UpdatePasskeyResponse = Message<"emailauthn.v1.UpdatePasskeyResponse"> & {
    /**
     * @generated from field: emailauthn.v1.Passkey passkey = 1;
     */
    passkey?: Passkey | undefined;
};
/**
 * Describes the message emailauthn.v1.UpdatePasskeyResponse.
 * Use `create(UpdatePasskeyResponseSchema)` to create a new message.
 */
export declare const UpdatePasskeyResponseSchema: GenMessage<UpdatePasskeyResponse>;
/**
 * @generated from message emailauthn.v1.DeletePasskeyRequest
 */
export type DeletePasskeyRequest = Message<"emailauthn.v1.DeletePasskeyRequest"> & {
    /**
     * `projects/{project}/users/{user}/passkeys/{passkey}`. Required.
     *
     * @generated from field: string name = 1;
     */
    name: string;
    /**
     * Remove it even when it is the user's last way in. Secret key only.
     *
     * @generated from field: bool force = 2;
     */
    force: boolean;
};
/**
 * Describes the message emailauthn.v1.DeletePasskeyRequest.
 * Use `create(DeletePasskeyRequestSchema)` to create a new message.
 */
export declare const DeletePasskeyRequestSchema: GenMessage<DeletePasskeyRequest>;
/**
 * @generated from message emailauthn.v1.DeletePasskeyResponse
 */
export type DeletePasskeyResponse = Message<"emailauthn.v1.DeletePasskeyResponse"> & {};
/**
 * Describes the message emailauthn.v1.DeletePasskeyResponse.
 * Use `create(DeletePasskeyResponseSchema)` to create a new message.
 */
export declare const DeletePasskeyResponseSchema: GenMessage<DeletePasskeyResponse>;
/**
 * Registers and manages passkeys outside a sign-in. Secret key, or a user's access token for its own.
 *
 * @generated from service emailauthn.v1.PasskeyService
 */
export declare const PasskeyService: GenService<{
    /**
     * Creation options for `navigator.credentials.create()`. Registering needs a recent sign-in. AIP-136.
     *
     * @generated from rpc emailauthn.v1.PasskeyService.BeginPasskeyRegistration
     */
    beginPasskeyRegistration: {
        methodKind: "unary";
        input: typeof BeginPasskeyRegistrationRequestSchema;
        output: typeof BeginPasskeyRegistrationResponseSchema;
    };
    /**
     * AIP-136.
     *
     * @generated from rpc emailauthn.v1.PasskeyService.FinishPasskeyRegistration
     */
    finishPasskeyRegistration: {
        methodKind: "unary";
        input: typeof FinishPasskeyRegistrationRequestSchema;
        output: typeof FinishPasskeyRegistrationResponseSchema;
    };
    /**
     * AIP-132.
     *
     * @generated from rpc emailauthn.v1.PasskeyService.ListPasskeys
     */
    listPasskeys: {
        methodKind: "unary";
        input: typeof ListPasskeysRequestSchema;
        output: typeof ListPasskeysResponseSchema;
    };
    /**
     * AIP-134.
     *
     * @generated from rpc emailauthn.v1.PasskeyService.UpdatePasskey
     */
    updatePasskey: {
        methodKind: "unary";
        input: typeof UpdatePasskeyRequestSchema;
        output: typeof UpdatePasskeyResponseSchema;
    };
    /**
     * Needs a recent sign-in (assurance 2). AIP-135.
     *
     * @generated from rpc emailauthn.v1.PasskeyService.DeletePasskey
     */
    deletePasskey: {
        methodKind: "unary";
        input: typeof DeletePasskeyRequestSchema;
        output: typeof DeletePasskeyResponseSchema;
    };
}>;
