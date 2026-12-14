"use client";

import * as React from "react";
import { Plus, Trash } from "@phosphor-icons/react";
import {
  Badge,
  Button,
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  Checkbox,
  Input,
  useToast,
} from "@/components/ui";
import { useAdminPortal } from "@/components/admin/admin-portal-context";
import type { AdminWebsiteContentState } from "@/types/admin";

export default function AdminContentPage() {
  const { content, saveWebsiteContent } = useAdminPortal();
  const { toast } = useToast();

  const [draft, setDraft] = React.useState<AdminWebsiteContentState>(content);
  const [newQuestion, setNewQuestion] = React.useState("");
  const [newAnswer, setNewAnswer] = React.useState("");

  const handleAddFaq = () => {
    if (newQuestion.trim().length < 5 || newAnswer.trim().length < 8) {
      toast({
        title: "Enter both question and answer",
        variant: "warning",
      });
      return;
    }
    setDraft((prev) => ({
      ...prev,
      faqs: [
        ...prev.faqs,
        {
          id: `cms-faq-${Date.now()}`,
          question: newQuestion.trim(),
          answer: newAnswer.trim(),
          published: true,
        },
      ],
    }));
    setNewQuestion("");
    setNewAnswer("");
  };

  const handleSave = (event: React.FormEvent) => {
    event.preventDefault();
    saveWebsiteContent(draft);
    toast({
      title: "Website content saved (Demo)",
      description: "Recorded in Admin Audit Log.",
      variant: "success",
    });
  };

  return (
    <div className="space-y-6">
      <header className="flex flex-col justify-between gap-4 border-b border-border-subtle pb-5 sm:flex-row sm:items-end">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <h1 className="font-display text-3xl font-medium text-fg-primary">
              Website content management
            </h1>
            <Badge variant="neutral">Demo CMS</Badge>
          </div>
          <p className="mt-1 text-sm text-fg-secondary">
            Manage bilingual public homepage copy, announcement notices, and
            customer FAQ entries.
          </p>
        </div>
      </header>

      <form onSubmit={handleSave} className="space-y-6 max-w-4xl">
        <Card>
          <CardHeader className="border-b border-border-subtle pb-3.5">
            <CardTitle>Homepage hero &amp; support notice</CardTitle>
            <CardDescription>
              Keep messaging direct, factual, and free of unsupported claims.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4 pt-5">
            <Input
              label="Hero headline (English)"
              value={draft.heroHeadline}
              onChange={(e) =>
                setDraft((p) => ({ ...p, heroHeadline: e.target.value }))
              }
            />
            <Input
              label="Bangla subtitle"
              value={draft.heroBanglaSubtitle}
              onChange={(e) =>
                setDraft((p) => ({ ...p, heroBanglaSubtitle: e.target.value }))
              }
            />
            <Input
              label="Public support hours copy"
              value={draft.supportHoursText}
              onChange={(e) =>
                setDraft((p) => ({ ...p, supportHoursText: e.target.value }))
              }
            />

            <div className="space-y-3 border-t border-border-subtle pt-4">
              <Checkbox
                label="Display top announcement banner (preview)"
                checked={draft.announcementEnabled}
                onCheckedChange={(v) =>
                  setDraft((p) => ({ ...p, announcementEnabled: v === true }))
                }
              />
              {draft.announcementEnabled ? (
                <Input
                  label="Announcement text"
                  value={draft.announcementText}
                  onChange={(e) =>
                    setDraft((p) => ({
                      ...p,
                      announcementText: e.target.value,
                    }))
                  }
                />
              ) : null}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="border-b border-border-subtle pb-3.5">
            <CardTitle>Public FAQ entries ({draft.faqs.length})</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4 pt-5">
            <div className="divide-y divide-border-subtle rounded-[var(--radius-md)] border border-border-subtle">
              {draft.faqs.map((faq) => (
                <div
                  key={faq.id}
                  className="flex flex-col justify-between gap-3 p-4 sm:flex-row sm:items-start"
                >
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <p className="text-sm font-medium text-fg-primary">
                        {faq.question}
                      </p>
                      <Badge variant={faq.published ? "success" : "neutral"}>
                        {faq.published ? "Published" : "Draft"}
                      </Badge>
                    </div>
                    <p className="text-xs leading-relaxed text-fg-secondary">
                      {faq.answer}
                    </p>
                  </div>
                  <div className="flex shrink-0 items-center gap-2">
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      onClick={() =>
                        setDraft((p) => ({
                          ...p,
                          faqs: p.faqs.map((item) =>
                            item.id === faq.id
                              ? { ...item, published: !item.published }
                              : item,
                          ),
                        }))
                      }
                    >
                      {faq.published ? "Unpublish" : "Publish"}
                    </Button>
                    <button
                      type="button"
                      aria-label={`Delete FAQ ${faq.question}`}
                      onClick={() =>
                        setDraft((p) => ({
                          ...p,
                          faqs: p.faqs.filter((item) => item.id !== faq.id),
                        }))
                      }
                      className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-[var(--radius-sm)] text-fg-muted hover:bg-danger-bg hover:text-danger-fg"
                    >
                      <Trash size={14} aria-hidden={true} />
                    </button>
                  </div>
                </div>
              ))}
            </div>

            <div className="space-y-3 rounded-[var(--radius-md)] border border-dashed border-border-default bg-subtle/40 p-4">
              <p className="text-xs font-semibold text-fg-primary">
                Add new FAQ item
              </p>
              <Input
                label="Question"
                placeholder="e.g., Do technicians bring protective drop cloths?"
                value={newQuestion}
                onChange={(e) => setNewQuestion(e.target.value)}
              />
              <Input
                label="Answer"
                placeholder="Concise, plain-language answer..."
                value={newAnswer}
                onChange={(e) => setNewAnswer(e.target.value)}
              />
              <Button
                type="button"
                variant="outline"
                size="sm"
                leftIcon={<Plus size={14} aria-hidden={true} />}
                onClick={handleAddFaq}
              >
                Add FAQ to draft
              </Button>
            </div>
          </CardContent>
        </Card>

        <div className="flex justify-end">
          <Button type="submit" size="md">
            Save content changes
          </Button>
        </div>
      </form>
    </div>
  );
}
