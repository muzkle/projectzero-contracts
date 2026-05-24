import { Rarity } from '../enums/rarity.enum';
import { MissionType } from '../enums/mission-type.enum';
import { AlbumStatus } from '../enums/album-status.enum';

export interface MissionConfig {
  trackId?: string;
  minPlays?: number;
  windowDays?: number;
  appId?: number;
  achievementApiName?: string;
  codeHash?: string;
  maxRedemptions?: number;
}

export interface MissionDto {
  id: string;
  stickerId: string;
  type: MissionType;
  config: MissionConfig;
  windowStart?: string;
  windowEnd?: string;
  requiresMission: boolean;
}

export interface StickerDto {
  id: string;
  albumId: string;
  partnerId: string;
  name: string;
  description?: string;
  imageUrl: string;
  rarity: Rarity;
  supplyTotal?: number;
  supplyMinted: number;
  priceCents: number;
  currency: string;
  status: string;
  mission?: MissionDto;
}

export interface AlbumDto {
  id: string;
  partnerId: string;
  title: string;
  slug: string;
  coverUrl?: string;
  status: AlbumStatus;
  startsAt?: string;
  endsAt?: string;
  stickerCount?: number;
}

export interface CreateAlbumDto {
  title: string;
  slug: string;
  coverUrl?: string;
  startsAt?: string;
  endsAt?: string;
}

export interface CreateStickerDto {
  name: string;
  description?: string;
  imageUrl: string;
  rarity: Rarity;
  supplyTotal?: number;
  priceCents: number;
  requiresMission?: boolean;
}

export interface CreateMissionDto {
  type: MissionType;
  config: MissionConfig;
  windowStart?: string;
  windowEnd?: string;
}
