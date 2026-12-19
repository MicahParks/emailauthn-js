import type { GenFile, GenMessage, GenService } from "@bufbuild/protobuf/codegenv2";
import type { SocialIdentity } from "./social_identity_pb.js";
import type { Message } from "@bufbuild/protobuf";
/**
 * Describes the file emailauthn/v1/social_identity_service.proto.
 */
export declare const file_emailauthn_v1_social_identity_service: GenFile;
/**
 * @generated from message emailauthn.v1.ListSocialIdentitiesRequest
 */
export type ListSocialIdentitiesRequest = Message<"emailauthn.v1.ListSocialIdentitiesRequest"> & {
    /**
     * `projects/{project}/users/{user}`. Required.
     *
     * @generated from field: string parent = 1;
     */
    parent: string;
};
/**
 * Describes the message emailauthn.v1.ListSocialIdentitiesRequest.
 * Use `create(ListSocialIdentitiesRequestSchema)` to create a new message.
 */
export declare const ListSocialIdentitiesRequestSchema: GenMessage<ListSocialIdentitiesRequest>;
/**
 * @generated from message emailauthn.v1.ListSocialIdentitiesResponse
 */
export type ListSocialIdentitiesResponse = Message<"emailauthn.v1.ListSocialIdentitiesResponse"> & {
    /**
     * @generated from field: repeated emailauthn.v1.SocialIdentity social_identities = 1;
     */
    socialIdentities: SocialIdentity[];
};
/**
 * Describes the message emailauthn.v1.ListSocialIdentitiesResponse.
 * Use `create(ListSocialIdentitiesResponseSchema)` to create a new message.
 */
export declare const ListSocialIdentitiesResponseSchema: GenMessage<ListSocialIdentitiesResponse>;
/**
 * @generated from message emailauthn.v1.DeleteSocialIdentityRequest
 */
export type DeleteSocialIdentityRequest = Message<"emailauthn.v1.DeleteSocialIdentityRequest"> & {
    /**
     * `projects/{project}/users/{user}/socialIdentities/{social_identity}`. Required.
     *
     * @generated from field: string name = 1;
     */
    name: string;
    /**
     * Secret key only.
     *
     * @generated from field: bool force = 2;
     */
    force: boolean;
};
/**
 * Describes the message emailauthn.v1.DeleteSocialIdentityRequest.
 * Use `create(DeleteSocialIdentityRequestSchema)` to create a new message.
 */
export declare const DeleteSocialIdentityRequestSchema: GenMessage<DeleteSocialIdentityRequest>;
/**
 * @generated from message emailauthn.v1.DeleteSocialIdentityResponse
 */
export type DeleteSocialIdentityResponse = Message<"emailauthn.v1.DeleteSocialIdentityResponse"> & {};
/**
 * Describes the message emailauthn.v1.DeleteSocialIdentityResponse.
 * Use `create(DeleteSocialIdentityResponseSchema)` to create a new message.
 */
export declare const DeleteSocialIdentityResponseSchema: GenMessage<DeleteSocialIdentityResponse>;
/**
 * Lists and unlinks social identities; a LINK_IDENTITY flow links one. Secret key, or a user's access token for its own.
 *
 * @generated from service emailauthn.v1.SocialIdentityService
 */
export declare const SocialIdentityService: GenService<{
    /**
     * AIP-132.
     *
     * @generated from rpc emailauthn.v1.SocialIdentityService.ListSocialIdentities
     */
    listSocialIdentities: {
        methodKind: "unary";
        input: typeof ListSocialIdentitiesRequestSchema;
        output: typeof ListSocialIdentitiesResponseSchema;
    };
    /**
     * Refused when it is the user's last way in. Needs a recent sign-in. AIP-135.
     *
     * @generated from rpc emailauthn.v1.SocialIdentityService.DeleteSocialIdentity
     */
    deleteSocialIdentity: {
        methodKind: "unary";
        input: typeof DeleteSocialIdentityRequestSchema;
        output: typeof DeleteSocialIdentityResponseSchema;
    };
}>;
