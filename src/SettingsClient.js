export default class SettingsClient {
    /**
     * @param {OblectoSession} oblectoSession
     */
    constructor(oblectoSession) {
        this.oblectoSession = oblectoSession;
    }

    async testSeedbox({ storageDriver, storageDriverOptions }) {
        const response = await this.oblectoSession.axios.post('/api/v1/settings/seedboxes/test', {
            storageDriver, storageDriverOptions
        }, { timeout: 60000 });
        if (response.data?.success !== true) throw new Error('The server did not confirm the seedbox login.');
        return response.data;
    }

    async testProvider(provider) {
        return (await this.oblectoSession.axios.post(`/api/v1/settings/providers/${encodeURIComponent(provider)}/test`)).data;
    }

    async getAll() {
        let response = await this.oblectoSession.axios.get('/api/v1/settings');

        return response.data;
    }

    async update(config) {
        let response = await this.oblectoSession.axios.patch('/api/v1/settings', config);

        return response.data;
    }

    async getSection(section) {
        let response = await this.oblectoSession.axios.get(`/api/v1/settings/${section}`);

        return response.data;
    }

    async updateSection(section, payload) {
        let response = await this.oblectoSession.axios.patch(`/api/v1/settings/${section}`, payload);

        return response.data;
    }
}
