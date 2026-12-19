import type { GenFile, GenMessage } from "@bufbuild/protobuf/codegenv2";
import type { Timestamp } from "@bufbuild/protobuf/wkt";
import type { Message } from "@bufbuild/protobuf";
/**
 * Describes the file emailauthn/v1/totp.proto.
 */
export declare const file_emailauthn_v1_totp: GenFile;
/**
 * A user's confirmed authenticator app. One per user.
 *
 * @generated from message emailauthn.v1.TotpFactor
 */
export type TotpFactor = Message<"emailauthn.v1.TotpFactor"> & {
    /**
     * `projects/{project}/users/{user}/totpFactor`. Output only.
     *
     * @generated from field: string name = 1;
     */
    name: string;
    /**
     * Output only.
     *
     * @generated from field: google.protobuf.Timestamp confirm_time = 2;
     */
    confirmTime?: Timestamp | undefined;
    /**
     * Output only.
     *
     * @generated from field: google.protobuf.Timestamp last_use_time = 3;
     */
    lastUseTime?: Timestamp | undefined;
};
/**
 * Describes the message emailauthn.v1.TotpFactor.
 * Use `create(TotpFactorSchema)` to create a new message.
 */
export declare const TotpFactorSchema: GenMessage<TotpFactor>;
/**
 * An enrollment awaiting its first code. Ten minutes.
 *
 * @generated from message emailauthn.v1.TotpEnrollment
 */
export type TotpEnrollment = Message<"emailauthn.v1.TotpEnrollment"> & {
    /**
     * Base32 without padding, for manual entry.
     *
     * @generated from field: string secret = 1;
     */
    secret: string;
    /**
     * `otpauth://totp/{issuer}:{email}?secret=…&issuer={issuer}&algorithm=SHA1&digits=6&period=30`, the
     * issuer being the project's product name. Render as a QR code.
     *
     * @generated from field: string otpauth_uri = 2;
     */
    otpauthUri: string;
    /**
     * @generated from field: google.protobuf.Timestamp expire_time = 3;
     */
    expireTime?: Timestamp | undefined;
};
/**
 * Describes the message emailauthn.v1.TotpEnrollment.
 * Use `create(TotpEnrollmentSchema)` to create a new message.
 */
export declare const TotpEnrollmentSchema: GenMessage<TotpEnrollment>;
