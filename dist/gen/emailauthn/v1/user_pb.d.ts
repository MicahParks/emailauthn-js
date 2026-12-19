import type { GenFile, GenMessage } from "@bufbuild/protobuf/codegenv2";
import type { UserEmail } from "./user_email_pb.js";
import type { Timestamp } from "@bufbuild/protobuf/wkt";
import type { JsonObject, Message } from "@bufbuild/protobuf";
/**
 * Describes the file emailauthn/v1/user.proto.
 */
export declare const file_emailauthn_v1_user: GenFile;
/**
 * A person in a project, reached by any of their verified addresses.
 *
 * @generated from message emailauthn.v1.User
 */
export type User = Message<"emailauthn.v1.User"> & {
    /**
     * `projects/{project}/users/{user}`. Output only.
     *
     * @generated from field: string name = 1;
     */
    name: string;
    /**
     * The primary address, the `email` claim. Output only; change it with UserEmailService.
     *
     * @generated from field: string email = 2;
     */
    email: string;
    /**
     * When the primary address was last proven. Output only.
     *
     * @generated from field: google.protobuf.Timestamp email_verify_time = 3;
     */
    emailVerifyTime?: Timestamp | undefined;
    /**
     * The caller's own identifier. Unique within the project when set.
     *
     * @generated from field: string external_id = 4;
     */
    externalId: string;
    /**
     * Free-form data returned to secret-key callers only. At most 8 KiB as JSON.
     *
     * @generated from field: google.protobuf.Struct metadata = 5;
     */
    metadata?: JsonObject | undefined;
    /**
     * Claims in every access token under `claims`, and top level in ID tokens. At most 2 KiB; reserved keys refused.
     *
     * @generated from field: google.protobuf.Struct custom_claims = 6;
     */
    customClaims?: JsonObject | undefined;
    /**
     * A blocked user cannot complete a flow or refresh a session.
     *
     * @generated from field: bool blocked = 7;
     */
    blocked: boolean;
    /**
     * Output only.
     *
     * @generated from field: google.protobuf.Timestamp create_time = 8;
     */
    createTime?: Timestamp | undefined;
    /**
     * Output only.
     *
     * @generated from field: google.protobuf.Timestamp update_time = 9;
     */
    updateTime?: Timestamp | undefined;
    /**
     * Output only.
     *
     * @generated from field: google.protobuf.Timestamp last_sign_in_time = 10;
     */
    lastSignInTime?: Timestamp | undefined;
    /**
     * The `name` claim of the `profile` scope. At most 200 characters. Never asked for by the hosted page.
     *
     * @generated from field: string display_name = 11;
     */
    displayName: string;
    /**
     * Every address, the primary first. Output only.
     *
     * @generated from field: repeated emailauthn.v1.UserEmail emails = 12;
     */
    emails: UserEmail[];
    /**
     * `projects/{project}/groups/{group}`. Output only; change with GroupService.
     *
     * @generated from field: repeated string groups = 13;
     */
    groups: string[];
    /**
     * Output only.
     *
     * @generated from field: emailauthn.v1.UserCredentials credentials = 14;
     */
    credentials?: UserCredentials | undefined;
};
/**
 * Describes the message emailauthn.v1.User.
 * Use `create(UserSchema)` to create a new message.
 */
export declare const UserSchema: GenMessage<User>;
/**
 * What a user can sign in with. Never a secret.
 *
 * @generated from message emailauthn.v1.UserCredentials
 */
export type UserCredentials = Message<"emailauthn.v1.UserCredentials"> & {
    /**
     * @generated from field: bool password_set = 1;
     */
    passwordSet: boolean;
    /**
     * The password must change at the next sign-in.
     *
     * @generated from field: bool password_change_required = 2;
     */
    passwordChangeRequired: boolean;
    /**
     * @generated from field: bool totp_enrolled = 3;
     */
    totpEnrolled: boolean;
    /**
     * @generated from field: int32 passkey_count = 4;
     */
    passkeyCount: number;
    /**
     * @generated from field: int32 recovery_codes_remaining = 5;
     */
    recoveryCodesRemaining: number;
    /**
     * IDs of the linked social providers, such as `google`.
     *
     * @generated from field: repeated string social_providers = 6;
     */
    socialProviders: string[];
    /**
     * True when the user holds a second factor the sign-in policy counts now: TOTP or a passkey, with MFA on.
     *
     * @generated from field: bool mfa_enrolled = 7;
     */
    mfaEnrolled: boolean;
};
/**
 * Describes the message emailauthn.v1.UserCredentials.
 * Use `create(UserCredentialsSchema)` to create a new message.
 */
export declare const UserCredentialsSchema: GenMessage<UserCredentials>;
