import type { GenEnum, GenFile, GenMessage } from "@bufbuild/protobuf/codegenv2";
import type { Message } from "@bufbuild/protobuf";
/**
 * Describes the file emailauthn/v1/password.proto.
 */
export declare const file_emailauthn_v1_password: GenFile;
/**
 * A password hash from another system. Verified with its own algorithm at the user's first sign-in, then
 * replaced by argon2id.
 *
 * @generated from message emailauthn.v1.PasswordHash
 */
export type PasswordHash = Message<"emailauthn.v1.PasswordHash"> & {
    /**
     * Required.
     *
     * @generated from field: emailauthn.v1.PasswordHashAlgorithm algorithm = 1;
     */
    algorithm: PasswordHashAlgorithm;
    /**
     * The hash in its usual encoding, per algorithm. Required.
     *
     * @generated from field: string encoded = 2;
     */
    encoded: string;
    /**
     * FIREBASE_SCRYPT only: the project's hash parameters from the Firebase console.
     *
     * @generated from field: emailauthn.v1.FirebaseScryptParameters firebase = 3;
     */
    firebase?: FirebaseScryptParameters | undefined;
};
/**
 * Describes the message emailauthn.v1.PasswordHash.
 * Use `create(PasswordHashSchema)` to create a new message.
 */
export declare const PasswordHashSchema: GenMessage<PasswordHash>;
/**
 * @generated from message emailauthn.v1.FirebaseScryptParameters
 */
export type FirebaseScryptParameters = Message<"emailauthn.v1.FirebaseScryptParameters"> & {
    /**
     * Base64. Required.
     *
     * @generated from field: string signer_key = 1;
     */
    signerKey: string;
    /**
     * Base64. Required.
     *
     * @generated from field: string salt_separator = 2;
     */
    saltSeparator: string;
    /**
     * Required.
     *
     * @generated from field: int32 rounds = 3;
     */
    rounds: number;
    /**
     * Required.
     *
     * @generated from field: int32 memory_cost = 4;
     */
    memoryCost: number;
};
/**
 * Describes the message emailauthn.v1.FirebaseScryptParameters.
 * Use `create(FirebaseScryptParametersSchema)` to create a new message.
 */
export declare const FirebaseScryptParametersSchema: GenMessage<FirebaseScryptParameters>;
/**
 * @generated from enum emailauthn.v1.PasswordHashAlgorithm
 */
export declare enum PasswordHashAlgorithm {
    /**
     * @generated from enum value: PASSWORD_HASH_ALGORITHM_UNSPECIFIED = 0;
     */
    UNSPECIFIED = 0,
    /**
     * PHC: `$argon2id$v=19$m=…,t=…,p=…$salt$hash`.
     *
     * @generated from enum value: PASSWORD_HASH_ALGORITHM_ARGON2ID = 1;
     */
    ARGON2ID = 1,
    /**
     * PHC: `$argon2i$…`.
     *
     * @generated from enum value: PASSWORD_HASH_ALGORITHM_ARGON2I = 2;
     */
    ARGON2I = 2,
    /**
     * Modular crypt: `$2a$`, `$2b$`, or `$2y$`. Auth0, Supabase, and Clerk exports.
     *
     * @generated from enum value: PASSWORD_HASH_ALGORITHM_BCRYPT = 3;
     */
    BCRYPT = 3,
    /**
     * PHC: `$scrypt$ln=…,r=…,p=…$salt$hash`.
     *
     * @generated from enum value: PASSWORD_HASH_ALGORITHM_SCRYPT = 4;
     */
    SCRYPT = 4,
    /**
     * PHC `$pbkdf2-sha256$i=…$salt$hash`, or Django `pbkdf2_sha256$<iterations>$<salt>$<hash>`.
     *
     * @generated from enum value: PASSWORD_HASH_ALGORITHM_PBKDF2_SHA256 = 5;
     */
    PBKDF2_SHA256 = 5,
    /**
     * @generated from enum value: PASSWORD_HASH_ALGORITHM_PBKDF2_SHA512 = 6;
     */
    PBKDF2_SHA512 = 6,
    /**
     * Firebase's modified scrypt: `encoded` is `<base64 hash>$<base64 salt>`, with `firebase` set.
     *
     * @generated from enum value: PASSWORD_HASH_ALGORITHM_FIREBASE_SCRYPT = 7;
     */
    FIREBASE_SCRYPT = 7
}
/**
 * Describes the enum emailauthn.v1.PasswordHashAlgorithm.
 */
export declare const PasswordHashAlgorithmSchema: GenEnum<PasswordHashAlgorithm>;
