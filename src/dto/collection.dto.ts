import { AcquiredVia } from '../enums/acquired-via.enum';
import { Rarity } from '../enums/rarity.enum';
import { PurchaseStatus } from '../enums/purchase-status.enum';

export interface UserStickerDto {
  id: string;
  userId: string;
  stickerId: string;
  serialNumber: number;
  acquiredVia: AcquiredVia;
  acquiredAt: string;
  sticker?: StickerRefDto;
}

export interface StickerRefDto {
  id: string;
  albumId: string;
  partnerId: string;
  name: string;
  imageUrl: string;
  rarity: Rarity;
  priceCents: number;
}

export interface MissionProgressDto {
  userId: string;
  missionId: string;
  stickerId: string;
  progress: Record<string, unknown>;
  completedAt?: string;
  eligible: boolean;
}

export interface WishlistItemDto {
  userId: string;
  stickerId: string;
  sticker?: StickerRefDto;
  addedAt: string;
}

export interface ProfileDto {
  user: { id: string; displayName: string; avatarUrl?: string };
  recentStickers: UserStickerDto[];
  albumProgress: AlbumProgressDto[];
  stats: { totalStickers: number; legendaryCount: number };
}

export interface AlbumProgressDto {
  albumId: string;
  albumTitle: string;
  owned: number;
  total: number;
  percentage: number;
}

export interface RankingEntryDto {
  userId: string;
  displayName: string;
  score: number;
  rank: number;
}

export interface EligibilityDto {
  eligible: boolean;
  reason?: string;
  owned: boolean;
  missionCompleted: boolean;
}

export interface PurchaseDto {
  id: string;
  userId: string;
  stickerId: string;
  amountCents: number;
  platformFeeCents: number;
  partnerAmountCents: number;
  status: PurchaseStatus;
  clientSecret?: string;
  createdAt: string;
}

export interface CreatePurchaseDto {
  stickerId: string;
}

export interface StickerDetailDto extends StickerRefDto {
  owned: boolean;
  eligible: boolean;
  missionProgress?: MissionProgressDto;
  description?: string;
  supplyTotal?: number;
  supplyMinted: number;
}
