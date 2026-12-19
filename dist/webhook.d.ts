import { type Event } from "./gen/emailauthn/v1/event_pb.js";
export declare const webhookSignatureHeader = "EmailAuthn-Signature";
export declare const webhookEventHeader = "EmailAuthn-Event";
export declare const webhookEventIdHeader = "EmailAuthn-Event-Id";
export declare const webhookDeliveryIdHeader = "EmailAuthn-Delivery-Id";
export declare const defaultWebhookToleranceSeconds = 300;
export declare class WebhookSignatureError extends Error {
    name: string;
}
export interface VerifyWebhookOptions {
    secret: string;
    signature: string | null | undefined;
    body: string | Uint8Array | ArrayBuffer;
    toleranceSeconds?: number;
}
export declare function verifyWebhook(options: VerifyWebhookOptions): Promise<Event>;
