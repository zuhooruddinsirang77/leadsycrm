export type Stage =
  | "New"
  | "Contacted"
  | "Qualified"
  | "Proposal"
  | "Negotiation"
  | "Closed Won"
  | "Closed Lost";

export type LeadStatus = "Active" | "Inactive" | "Archived";

export type LeadSource =
  | "Website"
  | "Referral"
  | "Cold Call"
  | "Email Campaign"
  | "Social Media"
  | "Paid Advertising"
  | "Trade Show / Event"
  | "Partner"
  | "Existing Customer"
  | "Manual Entry"
  | "Other";

export interface Lead {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone?: string;
  company?: string;
  jobTitle?: string;
  linkedinUrl?: string;
  twitterHandle?: string;
  stage: Stage;
  status: LeadStatus;
  source: LeadSource;
  leadScore: number;
  estimatedValue: number;
  nextFollowUp?: string;
  tags: string[];
  avatarColor: string;
  createdBy: string;
  assignedTo: string;
  updatedAt: string;
}

export type TaskType = "task" | "email" | "call" | "meeting";

export interface Task {
  id: string;
  title: string;
  description?: string;
  type: TaskType;
  completed: boolean;
  dueDate?: string;
  relatedLeadId?: string;
  relatedLeadName?: string;
  assignedTo: string;
}

export interface ActivityEvent {
  id: string;
  label: string;
  eventType: string;
  relatedLeadName?: string;
  occurredAt: string;
}

export interface TeamMember {
  id: string;
  name: string;
  role: "Administrator" | "Manager" | "Sales Representative";
  avatarColor: string;
}

export interface Team {
  id: string;
  name: string;
  members: TeamMember[];
}

export interface Contact {
  id: string;
  firstName: string;
  lastName: string;
  company?: string;
  email: string;
  phone?: string;
  linkedinUrl?: string;
  twitterHandle?: string;
  type: "Lead" | "Customer" | "Vendor" | "Partner";
  avatarColor: string;
}
