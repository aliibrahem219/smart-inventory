import { UserType } from './enums';

export type JWTPayloadType = {
  id: number;
  role: UserType;
};

export type AccessTokenType = {
  accessToken: string;
};
