import type { GenEnum, GenFile, GenMessage } from "@bufbuild/protobuf/codegenv2";
import type { Timestamp } from "@bufbuild/protobuf/wkt";
import type { Message } from "@bufbuild/protobuf";
/**
 * Describes the file emailauthn/v1/social_identity.proto.
 */
export declare const file_emailauthn_v1_social_identity: GenFile;
/**
 * A user's account at a social provider, linked as a way to sign in.
 *
 * @generated from message emailauthn.v1.SocialIdentity
 */
export type SocialIdentity = Message<"emailauthn.v1.SocialIdentity"> & {
    /**
     * `projects/{project}/users/{user}/socialIdentities/{social_identity}`. Output only.
     *
     * @generated from field: string name = 1;
     */
    name: string;
    /**
     * The provider's ID, such as `google`. Output only.
     *
     * @generated from field: string provider = 2;
     */
    provider: string;
    /**
     * Output only.
     *
     * @generated from field: emailauthn.v1.SocialProviderKind kind = 3;
     */
    kind: SocialProviderKind;
    /**
     * The provider's stable ID for the account. Output only.
     *
     * @generated from field: string subject = 4;
     */
    subject: string;
    /**
     * The address the provider gave at the last sign-in. Output only.
     *
     * @generated from field: string email = 5;
     */
    email: string;
    /**
     * Output only.
     *
     * @generated from field: google.protobuf.Timestamp create_time = 6;
     */
    createTime?: Timestamp | undefined;
    /**
     * Output only.
     *
     * @generated from field: google.protobuf.Timestamp last_use_time = 7;
     */
    lastUseTime?: Timestamp | undefined;
};
/**
 * Describes the message emailauthn.v1.SocialIdentity.
 * Use `create(SocialIdentitySchema)` to create a new message.
 */
export declare const SocialIdentitySchema: GenMessage<SocialIdentity>;
/**
 * @generated from enum emailauthn.v1.SocialProviderKind
 */
export declare enum SocialProviderKind {
    /**
     * @generated from enum value: SOCIAL_PROVIDER_KIND_UNSPECIFIED = 0;
     */
    UNSPECIFIED = 0,
    /**
     * @generated from enum value: SOCIAL_PROVIDER_KIND_GOOGLE = 1;
     */
    GOOGLE = 1,
    /**
     * @generated from enum value: SOCIAL_PROVIDER_KIND_APPLE = 2;
     */
    APPLE = 2,
    /**
     * @generated from enum value: SOCIAL_PROVIDER_KIND_GITHUB = 3;
     */
    GITHUB = 3,
    /**
     * @generated from enum value: SOCIAL_PROVIDER_KIND_MICROSOFT = 4;
     */
    MICROSOFT = 4,
    /**
     * @generated from enum value: SOCIAL_PROVIDER_KIND_GITLAB = 5;
     */
    GITLAB = 5,
    /**
     * @generated from enum value: SOCIAL_PROVIDER_KIND_DISCORD = 6;
     */
    DISCORD = 6,
    /**
     * Any OpenID Connect provider by issuer.
     *
     * @generated from enum value: SOCIAL_PROVIDER_KIND_OIDC = 7;
     */
    OIDC = 7
}
/**
 * Describes the enum emailauthn.v1.SocialProviderKind.
 */
export declare const SocialProviderKindSchema: GenEnum<SocialProviderKind>;
