export interface AccessTokenClaims {
    iss: string;
    sub: string;
    aud: string[];
    exp: number;
    iat?: number;
    jti: string;
    sid: string;
    client_id: string;
    auth_time?: number;
    acr: string;
    amr: string[];
    scope?: string;
    email: string;
    email_verified: boolean;
    groups: string[];
    external_id?: string;
    claims: Record<string, unknown>;
}
export interface TokenVerifierOptions {
    issuer: string;
}
export interface TokenVerifier {
    readonly project: string;
    verify(accessToken: string): Promise<AccessTokenClaims>;
}
export declare function createTokenVerifier(options: TokenVerifierOptions): TokenVerifier;
