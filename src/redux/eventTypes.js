export const DEFAULT_EVENT_TYPE = 'football';

export const EVENT_TYPES = [
  { value: 'football', label: 'Футбольний матч', factor: 1 },
  { value: 'concert', label: 'Концерт (сцена на полі)', factor: 0.85 },
  { value: 'training', label: 'Відкрите тренування', factor: 0.3 },
];

export const getEventType = (value) =>
  EVENT_TYPES.find((type) => type.value === value) || EVENT_TYPES[0];

export const getItemCapacity = (item) =>
  Math.round(item.spectators * getEventType(item.eventType).factor);
