const uuidPattern = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/;
export function userName(project, user) {
    return `projects/${project}/users/${user}`;
}
export function sessionName(project, user, session) {
    return `${userName(project, user)}/sessions/${session}`;
}
export function parseUserName(name) {
    const [project, user] = parseName("projects/{project}/users/{user}", name);
    return { project: project, user: user };
}
export function parseSessionName(name) {
    const [project, user, session] = parseName("projects/{project}/users/{user}/sessions/{session}", name);
    return { project: project, user: user, session: session };
}
function parseName(pattern, name) {
    const want = pattern.split("/");
    const got = name.split("/");
    if (want.length !== got.length) {
        throw new TypeError(`${JSON.stringify(name)} is not shaped like ${pattern}`);
    }
    const ids = [];
    want.forEach((segment, i) => {
        const value = got[i];
        if (!segment.startsWith("{")) {
            if (segment !== value) {
                throw new TypeError(`${JSON.stringify(name)} is not shaped like ${pattern}`);
            }
            return;
        }
        if (!uuidPattern.test(value)) {
            throw new TypeError(`${JSON.stringify(name)} has a malformed ${segment}`);
        }
        ids.push(value);
    });
    return ids;
}
