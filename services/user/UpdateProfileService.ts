import { Injectable } from '@nestjs/common';
import { EvmarkClient } from '../../providers/EvmarkClient';

@Injectable()
export class UpdateProfileService {
    constructor(private readonly evmarkClient: EvmarkClient) { }

    async execute(authorization: string, body: any) {
        return this.evmarkClient.put('/internal/user/profile', body, {
            headers: { Authorization: authorization }
        });
    }
}
