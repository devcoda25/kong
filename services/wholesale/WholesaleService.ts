
import { Injectable } from '@nestjs/common';
import { EvmarkClient } from '../../providers/EvmarkClient';

@Injectable()
export class WholesaleService {
    constructor(private readonly client: EvmarkClient) { }

    async submitApplication(auth: string, body: any) {
        return this.client.post('/wholesale/application', body, {
            headers: { Authorization: auth },
        });
    }

    async getStatus(auth: string, teamId: string) {
        return this.client.get(`/wholesale/application/status?teamId=${teamId}`, {
            headers: { Authorization: auth },
        });
    }

    async reviewApplication(auth: string, id: string, body: any) {
        return this.client.patch(`/wholesale/application/${id}/review`, body, {
            headers: { Authorization: auth },
        });
    }
}
