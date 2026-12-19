import { ErrorReason } from "./gen/emailauthn/v1/error_reason_pb.js";
export declare const errorDomain = "emailauthn.com";
export declare function reasonOf(error: unknown): ErrorReason;
