import { Injectable } from '@nestjs/common';
import { EvmarkClient } from '../../providers/EvmarkClient';

@Injectable()
export class CreateCreatorService {
    constructor(private readonly evmarkClient: EvmarkClient) { }

    async execute(authorization: string, body: any) {
        return this.evmarkClient.post('/internal/creator', body, {
            headers: { Authorization: authorization }
        });
    }
}
