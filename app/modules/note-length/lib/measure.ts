import { MAX_NOTE_LENGTH } from "~/lib/notes";

export type NoteLength = {
  count: number;
  max: number;
  tooLong: boolean;
};

export function measure(body: string): NoteLength {
  // The save action trims before it checks the limit, so the counter does too:
  // otherwise trailing whitespace would show a note as too long that saves fine.
  const count = body.trim().length;
  return { count, max: MAX_NOTE_LENGTH, tooLong: count > MAX_NOTE_LENGTH };
}
