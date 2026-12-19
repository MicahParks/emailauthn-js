export declare function userName(project: string, user: string): string;
export declare function sessionName(project: string, user: string, session: string): string;
export declare function parseUserName(name: string): {
    project: string;
    user: string;
};
export declare function parseSessionName(name: string): {
    project: string;
    user: string;
    session: string;
};
