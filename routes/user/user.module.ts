import { Module } from '@nestjs/common';
import { GetProfileController } from '../../controllers/user/GetProfileController';
import { UpdateProfileController } from '../../controllers/user/UpdateProfileController';
import { EvmarkClient } from '../../providers/EvmarkClient';
import { GetProfileService } from '../../services/user/GetProfileService';
import { UpdateProfileService } from '../../services/user/UpdateProfileService';
import { SocialService } from '../../services/user/SocialService';
import { WishlistService } from '../../services/user/WishlistService';
import { UserSocialController } from '../../controllers/user/UserSocialController';

@Module({
    controllers: [GetProfileController, UpdateProfileController, UserSocialController],
    providers: [EvmarkClient, GetProfileService, UpdateProfileService, SocialService, WishlistService],
})
export class UserModule { }
