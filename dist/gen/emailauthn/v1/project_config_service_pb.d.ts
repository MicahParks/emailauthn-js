import type { GenFile, GenMessage, GenService } from "@bufbuild/protobuf/codegenv2";
import type { ProjectConfig } from "./project_config_pb.js";
import type { Message } from "@bufbuild/protobuf";
/**
 * Describes the file emailauthn/v1/project_config_service.proto.
 */
export declare const file_emailauthn_v1_project_config_service: GenFile;
/**
 * @generated from message emailauthn.v1.GetProjectConfigRequest
 */
export type GetProjectConfigRequest = Message<"emailauthn.v1.GetProjectConfigRequest"> & {};
/**
 * Describes the message emailauthn.v1.GetProjectConfigRequest.
 * Use `create(GetProjectConfigRequestSchema)` to create a new message.
 */
export declare const GetProjectConfigRequestSchema: GenMessage<GetProjectConfigRequest>;
/**
 * @generated from message emailauthn.v1.GetProjectConfigResponse
 */
export type GetProjectConfigResponse = Message<"emailauthn.v1.GetProjectConfigResponse"> & {
    /**
     * @generated from field: emailauthn.v1.ProjectConfig project_config = 1;
     */
    projectConfig?: ProjectConfig | undefined;
};
/**
 * Describes the message emailauthn.v1.GetProjectConfigResponse.
 * Use `create(GetProjectConfigResponseSchema)` to create a new message.
 */
export declare const GetProjectConfigResponseSchema: GenMessage<GetProjectConfigResponse>;
/**
 * What a sign-in page renders for a project: its factors, branding, and CAPTCHA. Publishable key, secret key, or a user's access token.
 *
 * @generated from service emailauthn.v1.ProjectConfigService
 */
export declare const ProjectConfigService: GenService<{
    /**
     * Secret or publishable key, or a user's access token. AIP-131.
     *
     * @generated from rpc emailauthn.v1.ProjectConfigService.GetProjectConfig
     */
    getProjectConfig: {
        methodKind: "unary";
        input: typeof GetProjectConfigRequestSchema;
        output: typeof GetProjectConfigResponseSchema;
    };
}>;
