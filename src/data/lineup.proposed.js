import { currentEvent } from './event.js';

export const proposedMinisters = currentEvent.ministers.filter(minister => minister.status === 'proposed');
