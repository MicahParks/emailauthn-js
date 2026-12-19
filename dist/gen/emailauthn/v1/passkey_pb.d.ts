import type { GenFile, GenMessage } from "@bufbuild/protobuf/codegenv2";
import type { Timestamp } from "@bufbuild/protobuf/wkt";
import type { Message } from "@bufbuild/protobuf";
/**
 * Describes the file emailauthn/v1/passkey.proto.
 */
export declare const file_emailauthn_v1_passkey: GenFile;
/**
 * A WebAuthn credential: a first factor, and a second factor when the policy says so.
 *
 * @generated from message emailauthn.v1.Passkey
 */
export type Passkey = Message<"emailauthn.v1.Passkey"> & {
    /**
     * `projects/{project}/users/{user}/passkeys/{passkey}`. Output only.
     *
     * @generated from field: string name = 1;
     */
    name: string;
    /**
     * 1 to 64 characters. Defaults to the authenticator's provider name.
     *
     * @generated from field: string display_name = 2;
     */
    displayName: string;
    /**
     * Base64url. Output only.
     *
     * @generated from field: string credential_id = 3;
     */
    credentialId: string;
    /**
     * Output only.
     *
     * @generated from field: string aaguid = 4;
     */
    aaguid: string;
    /**
     * Output only.
     *
     * @generated from field: repeated string transports = 5;
     */
    transports: string[];
    /**
     * A synced passkey (BE flag). Output only.
     *
     * @generated from field: bool backup_eligible = 6;
     */
    backupEligible: boolean;
    /**
     * Backed up at its last use (BS flag). Output only.
     *
     * @generated from field: bool backed_up = 7;
     */
    backedUp: boolean;
    /**
     * Output only.
     *
     * @generated from field: google.protobuf.Timestamp create_time = 8;
     */
    createTime?: Timestamp | undefined;
    /**
     * Output only.
     *
     * @generated from field: google.protobuf.Timestamp last_use_time = 9;
     */
    lastUseTime?: Timestamp | undefined;
    /**
     * The relying party it is bound to. Output only.
     *
     * @generated from field: string rp_id = 10;
     */
    rpId: string;
};
/**
 * Describes the message emailauthn.v1.Passkey.
 * Use `create(PasskeySchema)` to create a new message.
 */
export declare const PasskeySchema: GenMessage<Passkey>;
