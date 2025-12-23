import { Injectable } from '@nestjs/common';
import { EvmarkClient } from '../../providers/EvmarkClient';

@Injectable()
export class CreateComplianceDocService {
    constructor(private readonly evmarkClient: EvmarkClient) { }

    async execute(authorization: string, body: any) {
        return this.evmarkClient.post('/internal/compliance', body, {
            headers: { Authorization: authorization }
        });
    }
}
