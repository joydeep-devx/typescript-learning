/**
 * Purpose:        Build a specific shape on top of a general one.
 * Main concept:   `extends` copies the parent's members and adds more.
 * Should compile: Yes.
 * Expected output:
 *   [EVT-1] Team Standup
 *   [EVT-2] TypeScript Workshop (online, https://meet.example.com/ts)
 *   [EVT-3] Annual Meetup (venue: Science City)
 *
 * Run it:  npm run example 03-Objects-and-Interfaces/examples/extending-interfaces.ts
 */

interface Event {
  id: string;
  title: string;
}

// OnlineEvent has everything Event has, plus joinUrl.
interface OnlineEvent extends Event {
  joinUrl: string;
}

interface InPersonEvent extends Event {
  venue: string;
}

const standup: Event = { id: 'EVT-1', title: 'Team Standup' };

const workshop: OnlineEvent = {
  id: 'EVT-2',
  title: 'TypeScript Workshop',
  joinUrl: 'https://meet.example.com/ts',
};

const meetup: InPersonEvent = {
  id: 'EVT-3',
  title: 'Annual Meetup',
  venue: 'Science City',
};

// A function taking Event accepts the extended types too: each one has everything
// Event requires. This is the narrow-to-wide rule from Module 02, applied to objects.
function printEvent(event: Event): void {
  console.log(`[${event.id}] ${event.title}`);
}

printEvent(standup);

// The extra members are still available where the specific type is known.
console.log(`[${workshop.id}] ${workshop.title} (online, ${workshop.joinUrl})`);
console.log(`[${meetup.id}] ${meetup.title} (venue: ${meetup.venue})`);

export {};
