import type { GenFile, GenMessage, GenService } from "@bufbuild/protobuf/codegenv2";
import type { Group } from "./group_pb.js";
import type { FieldMask } from "@bufbuild/protobuf/wkt";
import type { Message } from "@bufbuild/protobuf";
/**
 * Describes the file emailauthn/v1/group_service.proto.
 */
export declare const file_emailauthn_v1_group_service: GenFile;
/**
 * @generated from message emailauthn.v1.CreateGroupRequest
 */
export type CreateGroupRequest = Message<"emailauthn.v1.CreateGroupRequest"> & {
    /**
     * Required.
     *
     * @generated from field: emailauthn.v1.Group group = 1;
     */
    group?: Group | undefined;
    /**
     * AIP-155.
     *
     * @generated from field: string request_id = 2;
     */
    requestId: string;
};
/**
 * Describes the message emailauthn.v1.CreateGroupRequest.
 * Use `create(CreateGroupRequestSchema)` to create a new message.
 */
export declare const CreateGroupRequestSchema: GenMessage<CreateGroupRequest>;
/**
 * @generated from message emailauthn.v1.CreateGroupResponse
 */
export type CreateGroupResponse = Message<"emailauthn.v1.CreateGroupResponse"> & {
    /**
     * @generated from field: emailauthn.v1.Group group = 1;
     */
    group?: Group | undefined;
};
/**
 * Describes the message emailauthn.v1.CreateGroupResponse.
 * Use `create(CreateGroupResponseSchema)` to create a new message.
 */
export declare const CreateGroupResponseSchema: GenMessage<CreateGroupResponse>;
/**
 * @generated from message emailauthn.v1.GetGroupRequest
 */
export type GetGroupRequest = Message<"emailauthn.v1.GetGroupRequest"> & {
    /**
     * `projects/{project}/groups/{group}`. Required.
     *
     * @generated from field: string name = 1;
     */
    name: string;
};
/**
 * Describes the message emailauthn.v1.GetGroupRequest.
 * Use `create(GetGroupRequestSchema)` to create a new message.
 */
export declare const GetGroupRequestSchema: GenMessage<GetGroupRequest>;
/**
 * @generated from message emailauthn.v1.GetGroupResponse
 */
export type GetGroupResponse = Message<"emailauthn.v1.GetGroupResponse"> & {
    /**
     * @generated from field: emailauthn.v1.Group group = 1;
     */
    group?: Group | undefined;
};
/**
 * Describes the message emailauthn.v1.GetGroupResponse.
 * Use `create(GetGroupResponseSchema)` to create a new message.
 */
export declare const GetGroupResponseSchema: GenMessage<GetGroupResponse>;
/**
 * @generated from message emailauthn.v1.ListGroupsRequest
 */
export type ListGroupsRequest = Message<"emailauthn.v1.ListGroupsRequest"> & {
    /**
     * At most 200. Defaults to 50.
     *
     * @generated from field: int32 page_size = 1;
     */
    pageSize: number;
    /**
     * @generated from field: string page_token = 2;
     */
    pageToken: string;
};
/**
 * Describes the message emailauthn.v1.ListGroupsRequest.
 * Use `create(ListGroupsRequestSchema)` to create a new message.
 */
export declare const ListGroupsRequestSchema: GenMessage<ListGroupsRequest>;
/**
 * @generated from message emailauthn.v1.ListGroupsResponse
 */
export type ListGroupsResponse = Message<"emailauthn.v1.ListGroupsResponse"> & {
    /**
     * @generated from field: repeated emailauthn.v1.Group groups = 1;
     */
    groups: Group[];
    /**
     * @generated from field: string next_page_token = 2;
     */
    nextPageToken: string;
};
/**
 * Describes the message emailauthn.v1.ListGroupsResponse.
 * Use `create(ListGroupsResponseSchema)` to create a new message.
 */
export declare const ListGroupsResponseSchema: GenMessage<ListGroupsResponse>;
/**
 * @generated from message emailauthn.v1.UpdateGroupRequest
 */
export type UpdateGroupRequest = Message<"emailauthn.v1.UpdateGroupRequest"> & {
    /**
     * Required.
     *
     * @generated from field: emailauthn.v1.Group group = 1;
     */
    group?: Group | undefined;
    /**
     * Paths among `display_name`, `description`, `auto_join`, `auto_join_domains`. Required.
     *
     * @generated from field: google.protobuf.FieldMask update_mask = 2;
     */
    updateMask?: FieldMask | undefined;
};
/**
 * Describes the message emailauthn.v1.UpdateGroupRequest.
 * Use `create(UpdateGroupRequestSchema)` to create a new message.
 */
export declare const UpdateGroupRequestSchema: GenMessage<UpdateGroupRequest>;
/**
 * @generated from message emailauthn.v1.UpdateGroupResponse
 */
export type UpdateGroupResponse = Message<"emailauthn.v1.UpdateGroupResponse"> & {
    /**
     * @generated from field: emailauthn.v1.Group group = 1;
     */
    group?: Group | undefined;
};
/**
 * Describes the message emailauthn.v1.UpdateGroupResponse.
 * Use `create(UpdateGroupResponseSchema)` to create a new message.
 */
export declare const UpdateGroupResponseSchema: GenMessage<UpdateGroupResponse>;
/**
 * @generated from message emailauthn.v1.DeleteGroupRequest
 */
export type DeleteGroupRequest = Message<"emailauthn.v1.DeleteGroupRequest"> & {
    /**
     * `projects/{project}/groups/{group}`. Required.
     *
     * @generated from field: string name = 1;
     */
    name: string;
};
/**
 * Describes the message emailauthn.v1.DeleteGroupRequest.
 * Use `create(DeleteGroupRequestSchema)` to create a new message.
 */
export declare const DeleteGroupRequestSchema: GenMessage<DeleteGroupRequest>;
/**
 * @generated from message emailauthn.v1.DeleteGroupResponse
 */
export type DeleteGroupResponse = Message<"emailauthn.v1.DeleteGroupResponse"> & {};
/**
 * Describes the message emailauthn.v1.DeleteGroupResponse.
 * Use `create(DeleteGroupResponseSchema)` to create a new message.
 */
export declare const DeleteGroupResponseSchema: GenMessage<DeleteGroupResponse>;
/**
 * @generated from message emailauthn.v1.AddGroupMembersRequest
 */
export type AddGroupMembersRequest = Message<"emailauthn.v1.AddGroupMembersRequest"> & {
    /**
     * `projects/{project}/groups/{group}`. Required.
     *
     * @generated from field: string group = 1;
     */
    group: string;
    /**
     * `projects/{project}/users/{user}`, 1 to 100. Required.
     *
     * @generated from field: repeated string users = 2;
     */
    users: string[];
};
/**
 * Describes the message emailauthn.v1.AddGroupMembersRequest.
 * Use `create(AddGroupMembersRequestSchema)` to create a new message.
 */
export declare const AddGroupMembersRequestSchema: GenMessage<AddGroupMembersRequest>;
/**
 * @generated from message emailauthn.v1.AddGroupMembersResponse
 */
export type AddGroupMembersResponse = Message<"emailauthn.v1.AddGroupMembersResponse"> & {
    /**
     * @generated from field: emailauthn.v1.Group group = 1;
     */
    group?: Group | undefined;
};
/**
 * Describes the message emailauthn.v1.AddGroupMembersResponse.
 * Use `create(AddGroupMembersResponseSchema)` to create a new message.
 */
export declare const AddGroupMembersResponseSchema: GenMessage<AddGroupMembersResponse>;
/**
 * @generated from message emailauthn.v1.RemoveGroupMembersRequest
 */
export type RemoveGroupMembersRequest = Message<"emailauthn.v1.RemoveGroupMembersRequest"> & {
    /**
     * `projects/{project}/groups/{group}`. Required.
     *
     * @generated from field: string group = 1;
     */
    group: string;
    /**
     * `projects/{project}/users/{user}`, 1 to 100. Required.
     *
     * @generated from field: repeated string users = 2;
     */
    users: string[];
};
/**
 * Describes the message emailauthn.v1.RemoveGroupMembersRequest.
 * Use `create(RemoveGroupMembersRequestSchema)` to create a new message.
 */
export declare const RemoveGroupMembersRequestSchema: GenMessage<RemoveGroupMembersRequest>;
/**
 * @generated from message emailauthn.v1.RemoveGroupMembersResponse
 */
export type RemoveGroupMembersResponse = Message<"emailauthn.v1.RemoveGroupMembersResponse"> & {
    /**
     * @generated from field: emailauthn.v1.Group group = 1;
     */
    group?: Group | undefined;
};
/**
 * Describes the message emailauthn.v1.RemoveGroupMembersResponse.
 * Use `create(RemoveGroupMembersResponseSchema)` to create a new message.
 */
export declare const RemoveGroupMembersResponseSchema: GenMessage<RemoveGroupMembersResponse>;
/**
 * Groups and their group members. Secret key only. Group members are listed with `ListUsers(group)`.
 *
 * @generated from service emailauthn.v1.GroupService
 */
export declare const GroupService: GenService<{
    /**
     * AIP-133.
     *
     * @generated from rpc emailauthn.v1.GroupService.CreateGroup
     */
    createGroup: {
        methodKind: "unary";
        input: typeof CreateGroupRequestSchema;
        output: typeof CreateGroupResponseSchema;
    };
    /**
     * AIP-131.
     *
     * @generated from rpc emailauthn.v1.GroupService.GetGroup
     */
    getGroup: {
        methodKind: "unary";
        input: typeof GetGroupRequestSchema;
        output: typeof GetGroupResponseSchema;
    };
    /**
     * Ordered by display name. AIP-132.
     *
     * @generated from rpc emailauthn.v1.GroupService.ListGroups
     */
    listGroups: {
        methodKind: "unary";
        input: typeof ListGroupsRequestSchema;
        output: typeof ListGroupsResponseSchema;
    };
    /**
     * AIP-134.
     *
     * @generated from rpc emailauthn.v1.GroupService.UpdateGroup
     */
    updateGroup: {
        methodKind: "unary";
        input: typeof UpdateGroupRequestSchema;
        output: typeof UpdateGroupResponseSchema;
    };
    /**
     * Refused while an OIDC client admits only listed groups and this is one of them. AIP-135.
     *
     * @generated from rpc emailauthn.v1.GroupService.DeleteGroup
     */
    deleteGroup: {
        methodKind: "unary";
        input: typeof DeleteGroupRequestSchema;
        output: typeof DeleteGroupResponseSchema;
    };
    /**
     * Adds up to 100 users; already a group member is not an error. AIP-136.
     *
     * @generated from rpc emailauthn.v1.GroupService.AddGroupMembers
     */
    addGroupMembers: {
        methodKind: "unary";
        input: typeof AddGroupMembersRequestSchema;
        output: typeof AddGroupMembersResponseSchema;
    };
    /**
     * Removes up to 100 users; not a group member is not an error. AIP-136.
     *
     * @generated from rpc emailauthn.v1.GroupService.RemoveGroupMembers
     */
    removeGroupMembers: {
        methodKind: "unary";
        input: typeof RemoveGroupMembersRequestSchema;
        output: typeof RemoveGroupMembersResponseSchema;
    };
}>;
