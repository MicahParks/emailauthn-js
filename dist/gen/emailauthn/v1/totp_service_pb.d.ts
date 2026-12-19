import type { GenFile, GenMessage, GenService } from "@bufbuild/protobuf/codegenv2";
import type { TotpEnrollment, TotpFactor } from "./totp_pb.js";
import type { Message } from "@bufbuild/protobuf";
/**
 * Describes the file emailauthn/v1/totp_service.proto.
 */
export declare const file_emailauthn_v1_totp_service: GenFile;
/**
 * @generated from message emailauthn.v1.BeginTotpEnrollmentRequest
 */
export type BeginTotpEnrollmentRequest = Message<"emailauthn.v1.BeginTotpEnrollmentRequest"> & {
    /**
     * `projects/{project}/users/{user}`. Required.
     *
     * @generated from field: string parent = 1;
     */
    parent: string;
};
/**
 * Describes the message emailauthn.v1.BeginTotpEnrollmentRequest.
 * Use `create(BeginTotpEnrollmentRequestSchema)` to create a new message.
 */
export declare const BeginTotpEnrollmentRequestSchema: GenMessage<BeginTotpEnrollmentRequest>;
/**
 * @generated from message emailauthn.v1.BeginTotpEnrollmentResponse
 */
export type BeginTotpEnrollmentResponse = Message<"emailauthn.v1.BeginTotpEnrollmentResponse"> & {
    /**
     * @generated from field: emailauthn.v1.TotpEnrollment enrollment = 1;
     */
    enrollment?: TotpEnrollment | undefined;
};
/**
 * Describes the message emailauthn.v1.BeginTotpEnrollmentResponse.
 * Use `create(BeginTotpEnrollmentResponseSchema)` to create a new message.
 */
export declare const BeginTotpEnrollmentResponseSchema: GenMessage<BeginTotpEnrollmentResponse>;
/**
 * @generated from message emailauthn.v1.ConfirmTotpEnrollmentRequest
 */
export type ConfirmTotpEnrollmentRequest = Message<"emailauthn.v1.ConfirmTotpEnrollmentRequest"> & {
    /**
     * `projects/{project}/users/{user}`. Required.
     *
     * @generated from field: string parent = 1;
     */
    parent: string;
    /**
     * Required.
     *
     * @generated from field: string code = 2;
     */
    code: string;
};
/**
 * Describes the message emailauthn.v1.ConfirmTotpEnrollmentRequest.
 * Use `create(ConfirmTotpEnrollmentRequestSchema)` to create a new message.
 */
export declare const ConfirmTotpEnrollmentRequestSchema: GenMessage<ConfirmTotpEnrollmentRequest>;
/**
 * @generated from message emailauthn.v1.ConfirmTotpEnrollmentResponse
 */
export type ConfirmTotpEnrollmentResponse = Message<"emailauthn.v1.ConfirmTotpEnrollmentResponse"> & {
    /**
     * @generated from field: emailauthn.v1.TotpFactor totp_factor = 1;
     */
    totpFactor?: TotpFactor | undefined;
    /**
     * Set when this is the user's first second factor. Shown once.
     *
     * @generated from field: repeated string recovery_codes = 2;
     */
    recoveryCodes: string[];
};
/**
 * Describes the message emailauthn.v1.ConfirmTotpEnrollmentResponse.
 * Use `create(ConfirmTotpEnrollmentResponseSchema)` to create a new message.
 */
export declare const ConfirmTotpEnrollmentResponseSchema: GenMessage<ConfirmTotpEnrollmentResponse>;
/**
 * @generated from message emailauthn.v1.DeleteTotpFactorRequest
 */
export type DeleteTotpFactorRequest = Message<"emailauthn.v1.DeleteTotpFactorRequest"> & {
    /**
     * `projects/{project}/users/{user}/totpFactor`. Required.
     *
     * @generated from field: string name = 1;
     */
    name: string;
};
/**
 * Describes the message emailauthn.v1.DeleteTotpFactorRequest.
 * Use `create(DeleteTotpFactorRequestSchema)` to create a new message.
 */
export declare const DeleteTotpFactorRequestSchema: GenMessage<DeleteTotpFactorRequest>;
/**
 * @generated from message emailauthn.v1.DeleteTotpFactorResponse
 */
export type DeleteTotpFactorResponse = Message<"emailauthn.v1.DeleteTotpFactorResponse"> & {};
/**
 * Describes the message emailauthn.v1.DeleteTotpFactorResponse.
 * Use `create(DeleteTotpFactorResponseSchema)` to create a new message.
 */
export declare const DeleteTotpFactorResponseSchema: GenMessage<DeleteTotpFactorResponse>;
/**
 * @generated from message emailauthn.v1.RegenerateRecoveryCodesRequest
 */
export type RegenerateRecoveryCodesRequest = Message<"emailauthn.v1.RegenerateRecoveryCodesRequest"> & {
    /**
     * `projects/{project}/users/{user}`. Required.
     *
     * @generated from field: string parent = 1;
     */
    parent: string;
};
/**
 * Describes the message emailauthn.v1.RegenerateRecoveryCodesRequest.
 * Use `create(RegenerateRecoveryCodesRequestSchema)` to create a new message.
 */
export declare const RegenerateRecoveryCodesRequestSchema: GenMessage<RegenerateRecoveryCodesRequest>;
/**
 * @generated from message emailauthn.v1.RegenerateRecoveryCodesResponse
 */
export type RegenerateRecoveryCodesResponse = Message<"emailauthn.v1.RegenerateRecoveryCodesResponse"> & {
    /**
     * Ten codes, `xxxx-xxxx-xxxx-xxxx`. Shown once.
     *
     * @generated from field: repeated string recovery_codes = 1;
     */
    recoveryCodes: string[];
};
/**
 * Describes the message emailauthn.v1.RegenerateRecoveryCodesResponse.
 * Use `create(RegenerateRecoveryCodesResponseSchema)` to create a new message.
 */
export declare const RegenerateRecoveryCodesResponseSchema: GenMessage<RegenerateRecoveryCodesResponse>;
/**
 * Authenticator apps and recovery codes. A user's access token acts on its own user after a recent sign-in.
 *
 * @generated from service emailauthn.v1.TotpService
 */
export declare const TotpService: GenService<{
    /**
     * Replaces any pending enrollment. Secret key or user. AIP-136.
     *
     * @generated from rpc emailauthn.v1.TotpService.BeginTotpEnrollment
     */
    beginTotpEnrollment: {
        methodKind: "unary";
        input: typeof BeginTotpEnrollmentRequestSchema;
        output: typeof BeginTotpEnrollmentResponseSchema;
    };
    /**
     * Confirms with a code; replaces a confirmed factor. Secret key or user. AIP-136.
     *
     * @generated from rpc emailauthn.v1.TotpService.ConfirmTotpEnrollment
     */
    confirmTotpEnrollment: {
        methodKind: "unary";
        input: typeof ConfirmTotpEnrollmentRequestSchema;
        output: typeof ConfirmTotpEnrollmentResponseSchema;
    };
    /**
     * Secret key or user (assurance 2). AIP-135.
     *
     * @generated from rpc emailauthn.v1.TotpService.DeleteTotpFactor
     */
    deleteTotpFactor: {
        methodKind: "unary";
        input: typeof DeleteTotpFactorRequestSchema;
        output: typeof DeleteTotpFactorResponseSchema;
    };
    /**
     * Replaces all ten codes. Secret key or user (assurance 2). AIP-136.
     *
     * @generated from rpc emailauthn.v1.TotpService.RegenerateRecoveryCodes
     */
    regenerateRecoveryCodes: {
        methodKind: "unary";
        input: typeof RegenerateRecoveryCodesRequestSchema;
        output: typeof RegenerateRecoveryCodesResponseSchema;
    };
}>;
