import type { GenEnum, GenFile, GenMessage } from "@bufbuild/protobuf/codegenv2";
import type { Timestamp } from "@bufbuild/protobuf/wkt";
import type { Message } from "@bufbuild/protobuf";
/**
 * Describes the file emailauthn/v1/user_email.proto.
 */
export declare const file_emailauthn_v1_user_email: GenFile;
/**
 * One address of a user, the primary or a verified other. The user signs in with any of them.
 *
 * @generated from message emailauthn.v1.UserEmail
 */
export type UserEmail = Message<"emailauthn.v1.UserEmail"> & {
    /**
     * `projects/{project}/users/{user}/emails/{user_email}`. Output only.
     *
     * @generated from field: string name = 1;
     */
    name: string;
    /**
     * Lowercased; immutable.
     *
     * @generated from field: string address = 2;
     */
    address: string;
    /**
     * When it was proven. Unset only on a primary address the user has not proven yet. Output only.
     *
     * @generated from field: google.protobuf.Timestamp verify_time = 3;
     */
    verifyTime?: Timestamp | undefined;
    /**
     * Output only; change with SetPrimaryUserEmail or ChangeUserEmail.
     *
     * @generated from field: bool primary = 4;
     */
    primary: boolean;
    /**
     * Output only.
     *
     * @generated from field: google.protobuf.Timestamp create_time = 5;
     */
    createTime?: Timestamp | undefined;
    /**
     * Output only.
     *
     * @generated from field: emailauthn.v1.UserEmailSource source = 6;
     */
    source: UserEmailSource;
};
/**
 * Describes the message emailauthn.v1.UserEmail.
 * Use `create(UserEmailSchema)` to create a new message.
 */
export declare const UserEmailSchema: GenMessage<UserEmail>;
/**
 * @generated from enum emailauthn.v1.UserEmailSource
 */
export declare enum UserEmailSource {
    /**
     * @generated from enum value: USER_EMAIL_SOURCE_UNSPECIFIED = 0;
     */
    UNSPECIFIED = 0,
    /**
     * Proven by the flow that created the user.
     *
     * @generated from enum value: USER_EMAIL_SOURCE_SIGN_IN = 1;
     */
    SIGN_IN = 1,
    /**
     * @generated from enum value: USER_EMAIL_SOURCE_API = 2;
     */
    API = 2,
    /**
     * @generated from enum value: USER_EMAIL_SOURCE_IMPORT = 3;
     */
    IMPORT = 3,
    /**
     * Proven by the user through a VERIFY_EMAIL or CHANGE_EMAIL flow.
     *
     * @generated from enum value: USER_EMAIL_SOURCE_SELF = 4;
     */
    SELF = 4,
    /**
     * Asserted verified by a social provider.
     *
     * @generated from enum value: USER_EMAIL_SOURCE_SOCIAL = 5;
     */
    SOCIAL = 5
}
/**
 * Describes the enum emailauthn.v1.UserEmailSource.
 */
export declare const UserEmailSourceSchema: GenEnum<UserEmailSource>;
