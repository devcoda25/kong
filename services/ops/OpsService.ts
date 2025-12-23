
import { Injectable } from '@nestjs/common';
import { EvmarkClient } from '../../providers/EvmarkClient';

@Injectable()
export class OpsService {
    constructor(private readonly evmarkClient: EvmarkClient) { }

    async getFeatureFlags(authorization: string) {
        return this.evmarkClient.get('/ops/features', {
            headers: { Authorization: authorization }
        });
    }

    async toggleFeatureFlag(authorization: string, key: string, enabled: boolean) {
        return this.evmarkClient.post('/ops/features/toggle', { key, enabled }, {
            headers: { Authorization: authorization }
        });
    }
}
