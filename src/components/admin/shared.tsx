import { useRouter, type ErrorComponentProps } from "@tanstack/react-router";
import type { ReactNode } from "react";

import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";

export function AdminHeading({ title, description }: { title: string; description?: string }) {
  return (
    <div>
      <h2 className="text-2xl font-bold">{title}</h2>
      {description ? <p className="mt-1 text-sm text-muted-foreground">{description}</p> : null}
    </div>
  );
}

export function FormStatus({ error, notice }: { error: string; notice: string }) {
  if (error) {
    return (
      <p role="alert" className="text-sm font-medium text-destructive">
        {error}
      </p>
    );
  }
  return notice ? (
    <p role="status" className="text-sm font-medium text-primary">
      {notice}
    </p>
  ) : null;
}

export function ConfirmDelete({
  title,
  onConfirm,
  children,
}: {
  title: string;
  onConfirm: () => void;
  children?: ReactNode;
}) {
  return (
    <AlertDialog>
      <AlertDialogTrigger asChild>
        <Button variant="outline" size="sm">
          Delete
        </Button>
      </AlertDialogTrigger>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle className="break-words">Delete {title}?</AlertDialogTitle>
          <AlertDialogDescription>{children ?? "This cannot be undone."}</AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel>Cancel</AlertDialogCancel>
          <AlertDialogAction onClick={onConfirm}>Delete</AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}

export function AdminError({ reset }: ErrorComponentProps) {
  const router = useRouter();
  return (
    <div role="alert" className="rounded-xl border bg-card p-6">
      <p>This part of the dashboard could not be loaded.</p>
      <Button
        className="mt-4"
        onClick={() => {
          void router.invalidate();
          reset();
        }}
      >
        Try again
      </Button>
    </div>
  );
}

export function AdminNotFound() {
  return <p className="rounded-xl border bg-card p-6">That dashboard page does not exist.</p>;
}
