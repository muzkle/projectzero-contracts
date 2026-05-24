export const PURCHASE_COMPLETED_EVENT = 'purchase.completed';

export interface PurchaseCompletedEvent {
  eventId: string;
  purchaseId: string;
  userId: string;
  stickerId: string;
  partnerId: string;
  amountCents: number;
  occurredAt: string;
}

export const MISSION_VALIDATED_EVENT = 'mission.validated';

export interface MissionValidatedEvent {
  eventId: string;
  userId: string;
  missionId: string;
  stickerId: string;
  completed: boolean;
  progress: Record<string, unknown>;
  occurredAt: string;
}

export const STICKER_PUBLISHED_EVENT = 'sticker.published';

export interface StickerPublishedEvent {
  eventId: string;
  stickerId: string;
  albumId: string;
  partnerId: string;
  name: string;
  imageUrl: string;
  rarity: string;
  priceCents: number;
  supplyTotal?: number;
  occurredAt: string;
}

export const STICKER_MINTED_EVENT = 'sticker.minted';

export interface StickerMintedEvent {
  eventId: string;
  userStickerId: string;
  userId: string;
  stickerId: string;
  acquiredVia: string;
  serialNumber: number;
  occurredAt: string;
}

export const QUEUE_NAMES = {
  COLLECTION: 'collection',
  PAYMENT: 'payment',
  INTEGRATION: 'integration',
  CATALOG: 'catalog',
} as const;

export const JOB_NAMES = {
  PURCHASE_COMPLETED: 'purchase-completed',
  MISSION_VALIDATED: 'mission-validated',
  STICKER_PUBLISHED: 'sticker-published',
  VALIDATE_MISSION: 'validate-mission',
} as const;
