
import { Injectable } from '@nestjs/common';
import { EvmarkClient } from '../../providers/EvmarkClient';

@Injectable()
export class ComplianceService {
    constructor(private readonly evmarkClient: EvmarkClient) { }

    async getStatus(authorization: string, teamId: string) {
        return this.evmarkClient.get(`/compliance/status?teamId=${teamId}`, {
            headers: { Authorization: authorization }
        });
    }

    async getReminders(authorization: string, teamId: string) {
        return this.evmarkClient.get(`/compliance/reminders?teamId=${teamId}`, {
            headers: { Authorization: authorization }
        });
    }
}
