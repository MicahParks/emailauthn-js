import { type Interceptor } from "@connectrpc/connect";
export declare const defaultMaxRetries = 2;
export declare const defaultMaxRetryDelayMs = 2000;
export declare function retryRateLimited(maxRetries: number, maxRetryDelayMs: number): Interceptor;
