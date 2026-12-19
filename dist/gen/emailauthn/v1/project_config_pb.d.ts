import type { GenEnum, GenFile, GenMessage } from "@bufbuild/protobuf/codegenv2";
import type { CaptchaProvider, EmailPreset } from "./email_pb.js";
import type { AuthFactor } from "./flow_pb.js";
import type { SocialProviderKind } from "./social_identity_pb.js";
import type { Duration } from "@bufbuild/protobuf/wkt";
import type { Message } from "@bufbuild/protobuf";
/**
 * Describes the file emailauthn/v1/project_config.proto.
 */
export declare const file_emailauthn_v1_project_config: GenFile;
/**
 * What a sign-in page needs to render: methods, branding, CAPTCHA. Public; never about a user.
 *
 * @generated from message emailauthn.v1.ProjectConfig
 */
export type ProjectConfig = Message<"emailauthn.v1.ProjectConfig"> & {
    /**
     * `projects/{project}/projectConfig`. Output only.
     *
     * @generated from field: string name = 1;
     */
    name: string;
    /**
     * @generated from field: string product_name = 2;
     */
    productName: string;
    /**
     * `#rrggbb`.
     *
     * @generated from field: string brand_color = 3;
     */
    brandColor: string;
    /**
     * The text color that reads on `brand_color`.
     *
     * @generated from field: string brand_text_color = 4;
     */
    brandTextColor: string;
    /**
     * @generated from field: string logo_uri = 5;
     */
    logoUri: string;
    /**
     * @generated from field: string logo_dark_uri = 6;
     */
    logoDarkUri: string;
    /**
     * A square icon for favicons; empty when none was uploaded.
     *
     * @generated from field: string icon_uri = 7;
     */
    iconUri: string;
    /**
     * Enabled first factors: EMAIL_CODE and EMAIL_LINK per the preset, PASSWORD, PASSKEY, SOCIAL.
     *
     * @generated from field: repeated emailauthn.v1.AuthFactor first_factors = 8;
     */
    firstFactors: AuthFactor[];
    /**
     * @generated from field: emailauthn.v1.EmailPreset email_preset = 9;
     */
    emailPreset: EmailPreset;
    /**
     * @generated from field: emailauthn.v1.PasswordRules password = 10;
     */
    password?: PasswordRules | undefined;
    /**
     * @generated from field: emailauthn.v1.PasskeyConfig passkeys = 11;
     */
    passkeys?: PasskeyConfig | undefined;
    /**
     * @generated from field: repeated emailauthn.v1.SocialProviderSummary social_providers = 12;
     */
    socialProviders: SocialProviderSummary[];
    /**
     * @generated from field: emailauthn.v1.MfaMode mfa = 13;
     */
    mfa: MfaMode;
    /**
     * Factors that may be a second factor: TOTP, PASSKEY, and RECOVERY_CODE.
     *
     * @generated from field: repeated emailauthn.v1.AuthFactor second_factors = 14;
     */
    secondFactors: AuthFactor[];
    /**
     * @generated from field: bool sign_ups_enabled = 15;
     */
    signUpsEnabled: boolean;
    /**
     * @generated from field: emailauthn.v1.CaptchaConfig captcha = 16;
     */
    captcha?: CaptchaConfig | undefined;
    /**
     * @generated from field: emailauthn.v1.ProjectLinks links = 17;
     */
    links?: ProjectLinks | undefined;
    /**
     * BCP 47 tags the hosted page and emails are written in.
     *
     * @generated from field: repeated string locales = 18;
     */
    locales: string[];
    /**
     * How recent a sign-in sensitive self-service needs.
     *
     * @generated from field: google.protobuf.Duration reauthentication_window = 19;
     */
    reauthenticationWindow?: Duration | undefined;
    /**
     * A user has exactly one address, changed with a CHANGE_EMAIL flow.
     *
     * @generated from field: bool one_email_per_user = 20;
     */
    oneEmailPerUser: boolean;
};
/**
 * Describes the message emailauthn.v1.ProjectConfig.
 * Use `create(ProjectConfigSchema)` to create a new message.
 */
export declare const ProjectConfigSchema: GenMessage<ProjectConfig>;
/**
 * @generated from message emailauthn.v1.PasswordRules
 */
export type PasswordRules = Message<"emailauthn.v1.PasswordRules"> & {
    /**
     * @generated from field: int32 min_length = 1;
     */
    minLength: number;
    /**
     * @generated from field: int32 max_length = 2;
     */
    maxLength: number;
};
/**
 * Describes the message emailauthn.v1.PasswordRules.
 * Use `create(PasswordRulesSchema)` to create a new message.
 */
export declare const PasswordRulesSchema: GenMessage<PasswordRules>;
/**
 * @generated from message emailauthn.v1.PasskeyConfig
 */
export type PasskeyConfig = Message<"emailauthn.v1.PasskeyConfig"> & {
    /**
     * @generated from field: bool enabled = 1;
     */
    enabled: boolean;
    /**
     * @generated from field: string rp_id = 2;
     */
    rpId: string;
};
/**
 * Describes the message emailauthn.v1.PasskeyConfig.
 * Use `create(PasskeyConfigSchema)` to create a new message.
 */
export declare const PasskeyConfigSchema: GenMessage<PasskeyConfig>;
/**
 * @generated from message emailauthn.v1.SocialProviderSummary
 */
export type SocialProviderSummary = Message<"emailauthn.v1.SocialProviderSummary"> & {
    /**
     * Such as `google`.
     *
     * @generated from field: string id = 1;
     */
    id: string;
    /**
     * @generated from field: emailauthn.v1.SocialProviderKind kind = 2;
     */
    kind: SocialProviderKind;
    /**
     * The button's label.
     *
     * @generated from field: string display_name = 3;
     */
    displayName: string;
};
/**
 * Describes the message emailauthn.v1.SocialProviderSummary.
 * Use `create(SocialProviderSummarySchema)` to create a new message.
 */
export declare const SocialProviderSummarySchema: GenMessage<SocialProviderSummary>;
/**
 * @generated from message emailauthn.v1.CaptchaConfig
 */
export type CaptchaConfig = Message<"emailauthn.v1.CaptchaConfig"> & {
    /**
     * @generated from field: emailauthn.v1.CaptchaProvider provider = 1;
     */
    provider: CaptchaProvider;
    /**
     * @generated from field: string site_key = 2;
     */
    siteKey: string;
};
/**
 * Describes the message emailauthn.v1.CaptchaConfig.
 * Use `create(CaptchaConfigSchema)` to create a new message.
 */
export declare const CaptchaConfigSchema: GenMessage<CaptchaConfig>;
/**
 * @generated from message emailauthn.v1.ProjectLinks
 */
export type ProjectLinks = Message<"emailauthn.v1.ProjectLinks"> & {
    /**
     * @generated from field: string terms_uri = 1;
     */
    termsUri: string;
    /**
     * @generated from field: string privacy_uri = 2;
     */
    privacyUri: string;
    /**
     * @generated from field: string support_uri = 3;
     */
    supportUri: string;
};
/**
 * Describes the message emailauthn.v1.ProjectLinks.
 * Use `create(ProjectLinksSchema)` to create a new message.
 */
export declare const ProjectLinksSchema: GenMessage<ProjectLinks>;
/**
 * @generated from enum emailauthn.v1.MfaMode
 */
export declare enum MfaMode {
    /**
     * @generated from enum value: MFA_MODE_UNSPECIFIED = 0;
     */
    UNSPECIFIED = 0,
    /**
     * @generated from enum value: MFA_MODE_OFF = 1;
     */
    OFF = 1,
    /**
     * Users who enrolled a second factor must use it.
     *
     * @generated from enum value: MFA_MODE_OPTIONAL = 2;
     */
    OPTIONAL = 2,
    /**
     * Every user must, and enrolls one at sign-in when they have none.
     *
     * @generated from enum value: MFA_MODE_REQUIRED = 3;
     */
    REQUIRED = 3
}
/**
 * Describes the enum emailauthn.v1.MfaMode.
 */
export declare const MfaModeSchema: GenEnum<MfaMode>;
