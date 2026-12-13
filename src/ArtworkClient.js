export default class ArtworkClient {
    constructor(session) {
        this.session = session;
    }

    // Lookups and image processing can exceed the normal JSON request timeout.
    async candidates(type, id, kind) {
        const path = this.path(type, id, kind);
        return (await this.session.axios.get(path + '/candidates', { timeout: 20000 })).data;
    }

    async select(type, id, kind, candidateId) {
        const path = this.path(type, id, kind);
        return (await this.session.axios.post(path + '/select', { id: candidateId }, { timeout: 200000 })).data;
    }

    async upload(type, id, kind, file) {
        const body = new FormData();
        body.append('file', file);
        return (await this.session.axios.put(this.path(type, id, kind), body, { timeout: 60000 })).data;
    }

    async remove(type, id, kind) {
        return (await this.session.axios.delete(this.path(type, id, kind))).data;
    }

    path(type, id, kind) {
        return '/' + [type, id, kind].map(encodeURIComponent).join('/');
    }
}
