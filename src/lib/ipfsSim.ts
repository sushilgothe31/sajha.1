/**
 * Generates a realistic IPFS Content Identifier (CIDv1)
 */
export function generateIpfsCid(): string {
  const chars = 'abcdefghijklmnopqrstuvwxyz0123456789';
  let randomStr = '';
  for (let i = 0; i < 46; i++) {
    randomStr += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return `ipfs://bafybeic${randomStr}`;
}

/**
 * Generates a realistic Arweave Transaction ID
 */
export function generateArweaveTx(): string {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789_-';
  let randomStr = '';
  for (let i = 0; i < 43; i++) {
    randomStr += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return `ar://${randomStr}`;
}

export interface IpfsPayload {
  cid: string;
  arweaveTx: string;
  title: string;
  timestamp: string;
  location: {
    latitude: number;
    longitude: number;
    name: string;
  };
  photoBase64OrUrl: string;
  submittedBy: string;
  solanaProgram: string;
}

export function buildMetadataPayload(
  title: string,
  latitude: number,
  longitude: number,
  locationName: string,
  photoUrl: string,
  submittedBy: string
): IpfsPayload {
  const cid = generateIpfsCid();
  const arweaveTx = generateArweaveTx();
  return {
    cid,
    arweaveTx,
    title,
    timestamp: new Date().toISOString(),
    location: {
      latitude,
      longitude,
      name: locationName
    },
    photoBase64OrUrl: photoUrl,
    submittedBy,
    solanaProgram: 'Sajha11111111111111111111111111111111111111'
  };
}
