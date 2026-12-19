import { type Client } from "@connectrpc/connect";
import { FlowService } from "./gen/emailauthn/v1/flow_service_pb.js";
import { GroupService } from "./gen/emailauthn/v1/group_service_pb.js";
import { PasskeyService } from "./gen/emailauthn/v1/passkey_service_pb.js";
import { PasswordService } from "./gen/emailauthn/v1/password_service_pb.js";
import { ProjectConfigService } from "./gen/emailauthn/v1/project_config_service_pb.js";
import { SessionService } from "./gen/emailauthn/v1/session_service_pb.js";
import { SocialIdentityService } from "./gen/emailauthn/v1/social_identity_service_pb.js";
import { TotpService } from "./gen/emailauthn/v1/totp_service_pb.js";
import { UserEmailService } from "./gen/emailauthn/v1/user_email_service_pb.js";
import { UserService } from "./gen/emailauthn/v1/user_service_pb.js";
export interface ClientOptions {
    apiKey: string;
    baseUrl: string;
    fetch?: typeof globalThis.fetch;
    maxRetries?: number;
    maxRetryDelayMs?: number;
}
export interface EmailAuthnClient {
    flows: Client<typeof FlowService>;
    users: Client<typeof UserService>;
    userEmails: Client<typeof UserEmailService>;
    sessions: Client<typeof SessionService>;
    passwords: Client<typeof PasswordService>;
    totp: Client<typeof TotpService>;
    passkeys: Client<typeof PasskeyService>;
    socialIdentities: Client<typeof SocialIdentityService>;
    groups: Client<typeof GroupService>;
    projectConfig: Client<typeof ProjectConfigService>;
}
export declare function createClient(options: ClientOptions): EmailAuthnClient;
