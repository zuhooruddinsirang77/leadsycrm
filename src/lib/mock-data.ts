import type { Lead, Task, ActivityEvent, Team, Contact, Stage } from "./types";

const colors = [
  "bg-rose-200 text-rose-700",
  "bg-amber-200 text-amber-700",
  "bg-emerald-200 text-emerald-700",
  "bg-sky-200 text-sky-700",
  "bg-violet-200 text-violet-700",
  "bg-fuchsia-200 text-fuchsia-700",
  "bg-orange-200 text-orange-700",
];

function colorFor(seed: string) {
  const i = seed.charCodeAt(0) % colors.length;
  return colors[i];
}

export const stages: Stage[] = [
  "New",
  "Contacted",
  "Qualified",
  "Proposal",
  "Negotiation",
  "Closed Won",
  "Closed Lost",
];

export const leads: Lead[] = [
  {
    id: "l1",
    firstName: "David",
    lastName: "Wilson",
    email: "david.wilson@retail.com",
    phone: "+1-555-0127",
    company: "Retail Plus",
    jobTitle: "VP Operations",
    stage: "New",
    status: "Active",
    source: "Website",
    leadScore: 32,
    estimatedValue: 30000,
    tags: ["new-business"],
    avatarColor: colorFor("D"),
    createdBy: "Zuhoor Uddin",
    assignedTo: "Zuhoor Uddin",
    updatedAt: "2026-06-18",
  },
  {
    id: "l2",
    firstName: "Sarah",
    lastName: "Johnson",
    email: "sarah.j@innovate.co",
    phone: "+1-555-0124",
    company: "Innovate Co",
    jobTitle: "Director of Sales",
    stage: "Negotiation",
    status: "Active",
    source: "Referral",
    leadScore: 78,
    estimatedValue: 75000,
    nextFollowUp: "2026-06-24",
    tags: ["enterprise", "priority"],
    avatarColor: colorFor("S"),
    createdBy: "Zuhoor Uddin",
    assignedTo: "Zuhoor Uddin",
    updatedAt: "2026-06-17",
  },
  {
    id: "l3",
    firstName: "Robert",
    lastName: "Taylor",
    email: "bob.taylor@financeplus.com",
    phone: "+1-555-0129",
    company: "Finance Plus",
    stage: "New",
    status: "Active",
    source: "Cold Call",
    leadScore: 18,
    estimatedValue: 12000,
    tags: [],
    avatarColor: colorFor("R"),
    createdBy: "Zuhoor Uddin",
    assignedTo: "Zuhoor Uddin",
    updatedAt: "2026-06-15",
  },
  {
    id: "l4",
    firstName: "Emily",
    lastName: "Davis",
    email: "emily@globalmfg.com",
    phone: "+1-555-0126",
    company: "Global Manufacturing",
    stage: "Contacted",
    status: "Active",
    source: "Trade Show / Event",
    leadScore: 54,
    estimatedValue: 80000,
    nextFollowUp: "2026-06-22",
    tags: ["manufacturing"],
    avatarColor: colorFor("E"),
    createdBy: "Zuhoor Uddin",
    assignedTo: "Zuhoor Uddin",
    updatedAt: "2026-06-16",
  },
  {
    id: "l5",
    firstName: "Michael",
    lastName: "Brown",
    email: "m.brown@startupxyz.com",
    phone: "+1-555-0125",
    company: "StartupXYZ",
    stage: "Negotiation",
    status: "Active",
    source: "Email Campaign",
    leadScore: 61,
    estimatedValue: 25000,
    tags: ["startup"],
    avatarColor: colorFor("M"),
    createdBy: "Zuhoor Uddin",
    assignedTo: "Zuhoor Uddin",
    updatedAt: "2026-06-14",
  },
  {
    id: "l6",
    firstName: "Lisa",
    lastName: "Anderson",
    email: "l.anderson@healthsys.org",
    phone: "+1-555-0128",
    company: "HealthSys Group",
    stage: "Closed Won",
    status: "Archived",
    source: "Partner",
    leadScore: 95,
    estimatedValue: 120000,
    tags: ["healthcare", "closed"],
    avatarColor: colorFor("L"),
    createdBy: "Zuhoor Uddin",
    assignedTo: "Zuhoor Uddin",
    updatedAt: "2026-05-28",
  },
  {
    id: "l7",
    firstName: "Jennifer",
    lastName: "Martinez",
    email: "j.martinez@edutech.edu",
    phone: "+1-555-0130",
    company: "EduTech University",
    stage: "Qualified",
    status: "Active",
    source: "Website",
    leadScore: 47,
    estimatedValue: 55000,
    tags: ["education"],
    avatarColor: colorFor("J"),
    createdBy: "Zuhoor Uddin",
    assignedTo: "Zuhoor Uddin",
    updatedAt: "2026-06-12",
  },
  {
    id: "l8",
    firstName: "John",
    lastName: "Smith",
    email: "john.smith@techcorp.com",
    phone: "+1-555-0123",
    company: "TechCorp Solutions",
    stage: "Qualified",
    status: "Active",
    source: "Manual Entry",
    leadScore: 41,
    estimatedValue: 45000,
    tags: [],
    avatarColor: colorFor("J"),
    createdBy: "Zuhoor Uddin",
    assignedTo: "Zuhoor Uddin",
    updatedAt: "2026-06-10",
  },
];

export const tasks: Task[] = [
  {
    id: "t1",
    title: "Follow-up call with Emily Davis",
    description: "Check on decision timeline and address any concerns",
    type: "call",
    completed: false,
    dueDate: "2026-06-22",
    relatedLeadId: "l4",
    relatedLeadName: "Emily Davis",
    assignedTo: "Zuhoor Uddin",
  },
  {
    id: "t2",
    title: "Send proposal to Sarah Johnson",
    description: "Custom enterprise proposal with technical specifications",
    type: "email",
    completed: false,
    dueDate: "2026-06-23",
    relatedLeadId: "l2",
    relatedLeadName: "Sarah Johnson",
    assignedTo: "Zuhoor Uddin",
  },
  {
    id: "t3",
    title: "Discovery call with John Smith",
    description: "Discuss current pain points and technical requirements",
    type: "call",
    completed: true,
    dueDate: "2026-06-10",
    relatedLeadId: "l8",
    relatedLeadName: "John Smith",
    assignedTo: "Zuhoor Uddin",
  },
  {
    id: "t4",
    title: "Contract negotiation meeting",
    description: "Discuss pricing and contract terms with Michael Brown",
    type: "meeting",
    completed: true,
    dueDate: "2026-06-08",
    relatedLeadId: "l5",
    relatedLeadName: "Michael Brown",
    assignedTo: "Zuhoor Uddin",
  },
  {
    id: "t5",
    title: "Send demo link to David Wilson",
    description: "Provide access to interactive product demo",
    type: "email",
    completed: true,
    dueDate: "2026-06-05",
    relatedLeadId: "l1",
    relatedLeadName: "David Wilson",
    assignedTo: "Zuhoor Uddin",
  },
];

export const activity: ActivityEvent[] = [
  {
    id: "a1",
    label: "Emily Davis opened the proposal email",
    eventType: "email opened",
    relatedLeadName: "Emily Davis",
    occurredAt: "2026-06-19T14:20:00",
  },
  {
    id: "a2",
    label: "Demo meeting scheduled with Lisa Thompson",
    eventType: "meeting scheduled",
    relatedLeadName: "Lisa Thompson",
    occurredAt: "2026-06-19T10:05:00",
  },
  {
    id: "a3",
    label: "Robert Taylor submitted the contact form on the website",
    eventType: "form submitted",
    relatedLeadName: "Robert Taylor",
    occurredAt: "2026-06-18T09:40:00",
  },
  {
    id: "a4",
    label: "Welcome email sent to Sarah Johnson",
    eventType: "email sent",
    relatedLeadName: "Sarah Johnson",
    occurredAt: "2026-06-17T16:00:00",
  },
];

export const teams: Team[] = [
  {
    id: "team1",
    name: "Team Winner",
    members: [
      { id: "u1", name: "Zuhoor Uddin", role: "Administrator", avatarColor: colorFor("Z") },
      { id: "u2", name: "Aisha Khan", role: "Manager", avatarColor: colorFor("A") },
      { id: "u3", name: "Omar Farooq", role: "Sales Representative", avatarColor: colorFor("O") },
    ],
  },
];

export const contacts: Contact[] = leads.map((l) => ({
  id: l.id,
  firstName: l.firstName,
  lastName: l.lastName,
  company: l.company,
  email: l.email,
  phone: l.phone,
  linkedinUrl: l.linkedinUrl,
  twitterHandle: l.twitterHandle,
  type: "Lead",
  avatarColor: l.avatarColor,
}));

export function kpis(source: Lead[] = leads) {
  const totalLeads = source.length;
  const activeLeads = source.filter((l) => l.status === "Active").length;
  const closedWon = source.filter((l) => l.stage === "Closed Won");
  const totalRevenue = closedWon.reduce((sum, l) => sum + l.estimatedValue, 0);
  const qualifiedOrLater = source.filter((l) =>
    ["Qualified", "Proposal", "Negotiation", "Closed Won", "Closed Lost"].includes(l.stage)
  );
  const conversionRate = qualifiedOrLater.length
    ? (closedWon.length / qualifiedOrLater.length) * 100
    : 0;
  const pipelineValue = source
    .filter((l) => !["Closed Won", "Closed Lost"].includes(l.stage))
    .reduce((sum, l) => sum + l.estimatedValue, 0);
  const avgLeadScore =
    source.reduce((sum, l) => sum + l.leadScore, 0) / (source.length || 1);

  return {
    totalLeads,
    activeLeads,
    dealsWon: closedWon.length,
    totalRevenue,
    conversionRate,
    pipelineValue,
    avgLeadScore: Math.round(avgLeadScore),
  };
}

export function pipelineByStage(source: Lead[] = leads) {
  return stages.map((stage) => ({
    stage,
    count: source.filter((l) => l.stage === stage).length,
  }));
}

export function colorForName(seed: string) {
  return colorFor(seed);
}
