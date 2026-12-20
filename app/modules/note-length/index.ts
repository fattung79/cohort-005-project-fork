import { measure, type NoteLength } from "./lib/measure";

export type { NoteLength };

/**
 * How much of the note limit a draft uses, counted the way the save action
 * counts it. The lesson page shows this under the note.
 */
export function measureNote(body: string): NoteLength {
  return measure(body);
}
