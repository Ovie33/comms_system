export interface Attachment {
  name: string;
  size: string;
  url: string;
}

export interface Announcement {
  id: number;
  title: string;
  fullContent: string;
  priority: "high" | "medium" | "low";
  date: string;
  author: string;
  course: string;
  attachments: Attachment[];
}
