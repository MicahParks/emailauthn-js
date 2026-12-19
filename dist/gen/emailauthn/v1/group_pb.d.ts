import type { GenEnum, GenFile, GenMessage } from "@bufbuild/protobuf/codegenv2";
import type { Timestamp } from "@bufbuild/protobuf/wkt";
import type { Message } from "@bufbuild/protobuf";
/**
 * Describes the file emailauthn/v1/group.proto.
 */
export declare const file_emailauthn_v1_group: GenFile;
/**
 * A set of users, carried as the `groups` claim by UUID so a rename breaks nothing.
 *
 * @generated from message emailauthn.v1.Group
 */
export type Group = Message<"emailauthn.v1.Group"> & {
    /**
     * `projects/{project}/groups/{group}`. Output only.
     *
     * @generated from field: string name = 1;
     */
    name: string;
    /**
     * Unique in the project, case-insensitively. 1 to 100 characters. Required.
     *
     * @generated from field: string display_name = 2;
     */
    displayName: string;
    /**
     * At most 500 characters.
     *
     * @generated from field: string description = 3;
     */
    description: string;
    /**
     * Applied once, when a user is created; a change leaves existing users alone.
     *
     * @generated from field: emailauthn.v1.GroupAutoJoin auto_join = 4;
     */
    autoJoin: GroupAutoJoin;
    /**
     * Required for GROUP_AUTO_JOIN_DOMAINS. Subdomains match.
     *
     * @generated from field: repeated string auto_join_domains = 5;
     */
    autoJoinDomains: string[];
    /**
     * Output only.
     *
     * @generated from field: int32 member_count = 6;
     */
    memberCount: number;
    /**
     * Output only.
     *
     * @generated from field: google.protobuf.Timestamp create_time = 7;
     */
    createTime?: Timestamp | undefined;
    /**
     * Output only.
     *
     * @generated from field: google.protobuf.Timestamp update_time = 8;
     */
    updateTime?: Timestamp | undefined;
    /**
     * AIP-154. The management API refuses a stale one on update and delete.
     *
     * @generated from field: string etag = 9;
     */
    etag: string;
};
/**
 * Describes the message emailauthn.v1.Group.
 * Use `create(GroupSchema)` to create a new message.
 */
export declare const GroupSchema: GenMessage<Group>;
/**
 * @generated from enum emailauthn.v1.GroupAutoJoin
 */
export declare enum GroupAutoJoin {
    /**
     * Same as OFF.
     *
     * @generated from enum value: GROUP_AUTO_JOIN_UNSPECIFIED = 0;
     */
    UNSPECIFIED = 0,
    /**
     * @generated from enum value: GROUP_AUTO_JOIN_OFF = 1;
     */
    OFF = 1,
    /**
     * @generated from enum value: GROUP_AUTO_JOIN_EVERYONE = 2;
     */
    EVERYONE = 2,
    /**
     * Users whose primary address is in `auto_join_domains`.
     *
     * @generated from enum value: GROUP_AUTO_JOIN_DOMAINS = 3;
     */
    DOMAINS = 3
}
/**
 * Describes the enum emailauthn.v1.GroupAutoJoin.
 */
export declare const GroupAutoJoinSchema: GenEnum<GroupAutoJoin>;
