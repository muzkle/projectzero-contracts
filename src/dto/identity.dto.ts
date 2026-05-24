import { UserRole } from '../enums/user-role.enum';
import { PartnerStatus } from '../enums/partner-status.enum';

export interface UserDto {
  id: string;
  email: string;
  displayName: string;
  avatarUrl?: string;
  role: UserRole;
  isMinor?: boolean;
  createdAt: string;
}

export interface PartnerDto {
  id: string;
  legalName: string;
  displayName: string;
  slug: string;
  status: PartnerStatus;
  stripeConnectAccountId?: string;
  platformFeePercent: number;
  createdAt: string;
}

export interface RegisterDto {
  email: string;
  password: string;
  displayName: string;
  isMinor?: boolean;
}

export interface LoginDto {
  email: string;
  password: string;
}

export interface AuthTokensDto {
  accessToken: string;
  refreshToken: string;
  expiresIn: number;
}

export interface JwtPayload {
  sub: string;
  email: string;
  role: UserRole;
  partnerId?: string;
}

export interface CreatePartnerRequestDto {
  legalName: string;
  displayName: string;
  slug: string;
}

export interface PartnerMemberDto {
  id: string;
  partnerId: string;
  userId: string;
  role: 'owner' | 'editor';
}
