import { Injectable } from '@nestjs/common';
import { EvmarkClient } from '../../providers/EvmarkClient';

@Injectable()
export class GetProfileService {
    constructor(private readonly evmarkClient: EvmarkClient) { }

    async execute(authorization: string) {
        return this.evmarkClient.get('/internal/user/profile', {
            headers: { Authorization: authorization }
        });
    }
}
