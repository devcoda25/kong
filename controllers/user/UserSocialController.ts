
import { Controller, Post, Delete, Get, Body, Query, Req } from '@nestjs/common';
import { SocialService } from '../../services/user/SocialService';
import { WishlistService } from '../../services/user/WishlistService';
import { Request } from 'express';

@Controller('user')
export class UserSocialController {
    constructor(
        private readonly socialService: SocialService,
        private readonly wishlistService: WishlistService
    ) { }

    @Post('follow')
    async follow(@Req() req: Request, @Body() body: any) {
        if (body.type === 'creator') return this.socialService.followCreator(req.headers['authorization'], body.userId, body.targetId);
        if (body.type === 'seller') return this.socialService.followSeller(req.headers['authorization'], body.userId, body.targetId);
    }

    @Post('unfollow')
    async unfollow(@Req() req: Request, @Body() body: any) {
        if (body.type === 'creator') return this.socialService.unfollowCreator(req.headers['authorization'], body.userId, body.targetId);
        if (body.type === 'seller') return this.socialService.unfollowSeller(req.headers['authorization'], body.userId, body.targetId);
    }

    @Get('follows')
    async getFollows(@Req() req: Request, @Query('userId') userId: string) {
        return this.socialService.getFollows(req.headers['authorization'], userId);
    }

    @Post('wishlist')
    async addToWishlist(@Req() req: Request, @Body() body: any) {
        return this.wishlistService.addItem(req.headers['authorization'], body.userId, body);
    }

    @Delete('wishlist')
    async removeFromWishlist(@Req() req: Request, @Body() body: any) {
        if (body.itemId) return this.wishlistService.removeItem(req.headers['authorization'], body.userId, body.itemId);
        return this.wishlistService.removeByTarget(req.headers['authorization'], body.userId, body);
    }

    @Get('wishlist')
    async getWishlist(@Req() req: Request, @Query('userId') userId: string) {
        return this.wishlistService.getWishlist(req.headers['authorization'], userId);
    }
}
