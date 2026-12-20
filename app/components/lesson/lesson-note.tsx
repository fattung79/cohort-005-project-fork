import { useState } from "react";
import { useFetcher } from "react-router";
import { NotebookPen } from "lucide-react";
import { Button } from "~/components/ui/button";
import { Card, CardContent } from "~/components/ui/card";
import { Textarea } from "~/components/ui/textarea";
import { cn, formatRelativeTime } from "~/lib/utils";
import { measureNote, type NoteLength } from "~/modules/note-length";
import type { LessonLoaderData } from "./types";

export function LessonNote({
  note,
}: {
  note: Extract<LessonLoaderData, { view: "full" }>["note"];
}) {
  const fetcher = useFetcher<{ ok: boolean; error?: string }>();
  const isSaving = fetcher.state !== "idle";
  const error = fetcher.data?.error;
  const [body, setBody] = useState(note?.body ?? "");
  const length = measureNote(body);

  return (
    <Card className="mb-8">
      <CardContent className="space-y-3">
        <LessonNoteHeading />

        <fetcher.Form method="post" className="space-y-3">
          <input type="hidden" name="intent" value="save-note" />
          <Textarea
            name="body"
            rows={6}
            value={body}
            onChange={(event) => setBody(event.target.value)}
            placeholder="Only you can read this."
            aria-label="Your notes"
            className="resize-y"
          />
          <div className="flex items-center gap-3">
            <Button
              type="submit"
              size="sm"
              disabled={isSaving || length.tooLong}
            >
              {isSaving ? "Saving..." : "Save"}
            </Button>
            {error && <span className="text-sm text-red-600">{error}</span>}
            {!error && note && (
              <span
                suppressHydrationWarning
                className="text-xs text-muted-foreground"
              >
                Last edited {formatRelativeTime(note.updatedAt)}
              </span>
            )}
            <NoteLengthCounter length={length} />
          </div>
        </fetcher.Form>
      </CardContent>
    </Card>
  );
}

function NoteLengthCounter({ length }: { length: NoteLength }) {
  return (
    <span
      data-testid="note-length"
      className={cn(
        "ml-auto text-xs",
        length.tooLong ? "text-destructive" : "text-muted-foreground"
      )}
    >
      {length.count.toLocaleString("en")} / {length.max.toLocaleString("en")}{" "}
      characters
    </span>
  );
}

function LessonNoteHeading() {
  return (
    <div className="flex items-center gap-2">
      <NotebookPen className="size-4 text-muted-foreground" />
      <h2 className="font-semibold">Your notes</h2>
    </div>
  );
}
