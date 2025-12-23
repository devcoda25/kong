import { Injectable } from '@nestjs/common';
import { EvmarkClient } from '../../providers/EvmarkClient';

@Injectable()
export class CreateTeamService {
    constructor(private readonly evmarkClient: EvmarkClient) { }

    async execute(authorization: string, body: any) {
        return this.evmarkClient.post('/internal/team', body, {
            headers: { Authorization: authorization }
        });
    }
}
