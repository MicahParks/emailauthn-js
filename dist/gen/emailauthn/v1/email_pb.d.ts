import type { GenEnum, GenFile } from "@bufbuild/protobuf/codegenv2";
/**
 * Describes the file emailauthn/v1/email.proto.
 */
export declare const file_emailauthn_v1_email: GenFile;
/**
 * Which credentials a sign-in email carries.
 *
 * @generated from enum emailauthn.v1.EmailPreset
 */
export declare enum EmailPreset {
    /**
     * The project's default preset.
     *
     * @generated from enum value: EMAIL_PRESET_UNSPECIFIED = 0;
     */
    UNSPECIFIED = 0,
    /**
     * A code first, with a link beneath it.
     *
     * @generated from enum value: EMAIL_PRESET_CODE_AND_LINK = 1;
     */
    CODE_AND_LINK = 1,
    /**
     * @generated from enum value: EMAIL_PRESET_CODE_ONLY = 2;
     */
    CODE_ONLY = 2,
    /**
     * @generated from enum value: EMAIL_PRESET_LINK_ONLY = 3;
     */
    LINK_ONLY = 3
}
/**
 * Describes the enum emailauthn.v1.EmailPreset.
 */
export declare const EmailPresetSchema: GenEnum<EmailPreset>;
/**
 * Who delivers an email's code and link to the user.
 *
 * @generated from enum emailauthn.v1.EmailDelivery
 */
export declare enum EmailDelivery {
    /**
     * Same as `EMAIL_DELIVERY_EMAIL`.
     *
     * @generated from enum value: EMAIL_DELIVERY_UNSPECIFIED = 0;
     */
    UNSPECIFIED = 0,
    /**
     * The instance sends the email through the project's provider.
     *
     * @generated from enum value: EMAIL_DELIVERY_EMAIL = 1;
     */
    EMAIL = 1,
    /**
     * Nothing is sent; the response carries the code and link. Secret key only.
     *
     * @generated from enum value: EMAIL_DELIVERY_RETURNED = 2;
     */
    RETURNED = 2
}
/**
 * Describes the enum emailauthn.v1.EmailDelivery.
 */
export declare const EmailDeliverySchema: GenEnum<EmailDelivery>;
/**
 * The CAPTCHA a project asks of browser callers: a publishable key, a user's access token, or the hosted page.
 *
 * @generated from enum emailauthn.v1.CaptchaProvider
 */
export declare enum CaptchaProvider {
    /**
     * @generated from enum value: CAPTCHA_PROVIDER_UNSPECIFIED = 0;
     */
    UNSPECIFIED = 0,
    /**
     * @generated from enum value: CAPTCHA_PROVIDER_NONE = 1;
     */
    NONE = 1,
    /**
     * @generated from enum value: CAPTCHA_PROVIDER_TURNSTILE = 2;
     */
    TURNSTILE = 2,
    /**
     * @generated from enum value: CAPTCHA_PROVIDER_RECAPTCHA = 3;
     */
    RECAPTCHA = 3,
    /**
     * @generated from enum value: CAPTCHA_PROVIDER_HCAPTCHA = 4;
     */
    HCAPTCHA = 4
}
/**
 * Describes the enum emailauthn.v1.CaptchaProvider.
 */
export declare const CaptchaProviderSchema: GenEnum<CaptchaProvider>;
