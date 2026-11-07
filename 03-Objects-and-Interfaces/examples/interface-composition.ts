/**
 * Purpose:        Assemble a large shape from small, single-purpose ones.
 * Main concept:   An interface can extend several interfaces at once.
 * Should compile: Yes.
 * Expected output:
 *   USR-7 created 2026-01-10, updated 2026-02-02
 *   Joydeep (joydeep@example.com)
 *   API ok=true, 2 user(s)
 *
 * Run it:  npm run example 03-Objects-and-Interfaces/examples/interface-composition.ts
 */

// Each piece describes one concern.
interface Identifiable {
  id: string;
}

interface Timestamped {
  createdAt: string;
  updatedAt: string;
}

interface ContactDetails {
  name: string;
  email: string;
}

// Composed from all three, plus nothing of its own.
interface UserRecord extends Identifiable, Timestamped, ContactDetails {}

const user: UserRecord = {
  id: 'USR-7',
  createdAt: '2026-01-10',
  updatedAt: '2026-02-02',
  name: 'Joydeep',
  email: 'joydeep@example.com',
};

console.log(`${user.id} created ${user.createdAt}, updated ${user.updatedAt}`);
console.log(`${user.name} (${user.email})`);

// A realistic API envelope, composed the same way.
interface ApiMeta {
  ok: boolean;
  requestId: string;
}

interface UserListResponse extends ApiMeta {
  data: UserRecord[];
}

const response: UserListResponse = {
  ok: true,
  requestId: 'req-9001',
  data: [
    user,
    {
      id: 'USR-8',
      createdAt: '2026-02-01',
      updatedAt: '2026-02-01',
      name: 'Asha',
      email: 'asha@example.com',
    },
  ],
};

console.log(`API ok=${response.ok}, ${response.data.length} user(s)`);

// Worth remembering from Module 01: this envelope is a claim about data the program has
// not inspected. If the real response differs, nothing here catches it. Module 13
// covers validating it.

export {};
