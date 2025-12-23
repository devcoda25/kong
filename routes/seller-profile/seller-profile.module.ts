
import { Module } from '@nestjs/common';
import { SubmitOnboardingController } from '../../controllers/seller-profile/SubmitOnboardingController';
import { GetOnboardingStatusController } from '../../controllers/seller-profile/GetOnboardingStatusController';
import { GetOnboardingFeedbackController } from '../../controllers/seller-profile/GetOnboardingFeedbackController';
import { EvmarkClient } from '../../providers/EvmarkClient';
import { SellerProfileService } from '../../services/seller-profile/SellerProfileService';

@Module({
    controllers: [
        SubmitOnboardingController,
        GetOnboardingStatusController,
        GetOnboardingFeedbackController
    ],
    providers: [EvmarkClient, SellerProfileService],
})
export class SellerProfileModule { }
