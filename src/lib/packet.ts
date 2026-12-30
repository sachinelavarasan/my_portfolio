// Wire fires this on window whenever the packet moves on screen; NeedleField listens.
export const PACKET_EVENT = "packetmove";

export interface PacketPosition {
  x: number;
  y: number;
}

export const announcePacket = (detail: PacketPosition) =>
  window.dispatchEvent(new CustomEvent<PacketPosition>(PACKET_EVENT, { detail }));
