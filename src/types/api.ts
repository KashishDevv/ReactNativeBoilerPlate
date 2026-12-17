export type NormalizedApiError = {
  status: number | 'NETWORK' | 'TIMEOUT' | 'PARSE' | 'UNKNOWN';
  message: string;
};
