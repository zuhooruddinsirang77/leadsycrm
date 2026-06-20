"use client";

import { useState, FormEvent } from "react";
import { X, Upload } from "lucide-react";
import { useAddLead } from "./add-lead-context";
import { useLeads } from "@/lib/leads-store";
import { stages } from "@/lib/mock-data";
import type { LeadSource, LeadStatus, Stage } from "@/lib/types";

const sources: LeadSource[] = [
  "Website",
  "Referral",
  "Cold Call",
  "Email Campaign",
  "Social Media",
  "Paid Advertising",
  "Trade Show / Event",
  "Partner",
  "Existing Customer",
  "Manual Entry",
  "Other",
];

const statuses: LeadStatus[] = ["Active", "Inactive", "Archived"];

export function AddLeadModal() {
  const { isOpen, close } = useAddLead();
  const { addLead } = useLeads();
  const [tagInput, setTagInput] = useState("");

  if (!isOpen) return null;

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const tags = tagInput
      .split(",")
      .map((t) => t.trim())
      .filter(Boolean);

    addLead({
      firstName: String(form.get("firstName") || ""),
      lastName: String(form.get("lastName") || ""),
      email: String(form.get("email") || ""),
      phone: String(form.get("phone") || "") || undefined,
      company: String(form.get("company") || "") || undefined,
      jobTitle: String(form.get("jobTitle") || "") || undefined,
      linkedinUrl: String(form.get("linkedinUrl") || "") || undefined,
      twitterHandle: String(form.get("twitterHandle") || "") || undefined,
      stage: (String(form.get("stage")) as Stage) || "New",
      source: (String(form.get("source")) as LeadSource) || "Website",
      status: (String(form.get("status")) as LeadStatus) || "Active",
      leadScore: Number(form.get("leadScore") || 0),
      estimatedValue: Number(form.get("estimatedValue") || 0),
      nextFollowUp: String(form.get("nextFollowUp") || "") || undefined,
      tags,
    });

    setTagInput("");
    close();
  }

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-slate-900/40 p-4 pt-12">
      <div className="w-full max-w-2xl rounded-xl bg-white shadow-xl">
        <div className="flex items-center justify-between border-b border-slate-100 px-6 py-4">
          <h2 className="text-lg font-semibold text-slate-900">Add New Lead</h2>
          <button onClick={close} className="text-slate-400 hover:text-slate-600" aria-label="Close">
            <X size={20} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="max-h-[75vh] space-y-5 overflow-y-auto px-6 py-5">
          <div className="flex items-center gap-4">
            <div className="h-16 w-16 shrink-0 rounded-full bg-slate-100" />
            <button
              type="button"
              className="flex items-center gap-2 rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-600 hover:bg-slate-50"
            >
              <Upload size={14} /> Upload
            </button>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <Field label="First Name" name="firstName" required />
            <Field label="Last Name" name="lastName" required />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <Field label="Email" name="email" type="email" required />
            <Field label="Phone" name="phone" type="tel" />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <Field label="Company" name="company" />
            <Field label="Job Title" name="jobTitle" />
          </div>

          <div>
            <p className="mb-2 text-sm font-medium text-slate-700">Social Media Connections</p>
            <div className="grid grid-cols-2 gap-4">
              <Field label="LinkedIn Profile URL" name="linkedinUrl" placeholder="https://linkedin.com/in/username" />
              <Field label="Twitter Handle" name="twitterHandle" placeholder="@username" />
            </div>
          </div>

          <div className="grid grid-cols-3 gap-4">
            <SelectField label="Stage" name="stage" options={stages} defaultValue="New" />
            <SelectField label="Lead Source" name="source" options={sources} defaultValue="Website" />
            <SelectField label="Status" name="status" options={statuses} defaultValue="Active" />
          </div>

          <div className="grid grid-cols-3 gap-4">
            <Field label="Lead Score (0-100)" name="leadScore" type="number" min={0} max={100} defaultValue={0} />
            <Field label="Estimated Value ($)" name="estimatedValue" type="number" min={0} />
            <Field label="Next Follow Up" name="nextFollowUp" type="date" />
          </div>

          <div>
            <label className="mb-1.5 block text-sm font-medium text-slate-700">Tags</label>
            <input
              value={tagInput}
              onChange={(e) => setTagInput(e.target.value)}
              placeholder="comma-separated, e.g. enterprise, priority"
              className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm focus:border-violet-400 focus:ring-2 focus:ring-violet-100 focus:outline-none"
            />
          </div>

          <div className="flex justify-end gap-3 border-t border-slate-100 pt-4">
            <button
              type="button"
              onClick={close}
              className="rounded-lg border border-slate-200 px-4 py-2 text-sm font-medium text-slate-600 hover:bg-slate-50"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="rounded-lg bg-violet-600 px-4 py-2 text-sm font-medium text-white hover:bg-violet-700"
            >
              Add Lead
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

function Field({
  label,
  name,
  type = "text",
  required,
  placeholder,
  min,
  max,
  defaultValue,
}: {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
  placeholder?: string;
  min?: number;
  max?: number;
  defaultValue?: string | number;
}) {
  return (
    <div>
      <label className="mb-1.5 block text-sm font-medium text-slate-700">
        {label} {required && <span className="text-rose-500">*</span>}
      </label>
      <input
        name={name}
        type={type}
        required={required}
        placeholder={placeholder}
        min={min}
        max={max}
        defaultValue={defaultValue}
        className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm focus:border-violet-400 focus:ring-2 focus:ring-violet-100 focus:outline-none"
      />
    </div>
  );
}

function SelectField({
  label,
  name,
  options,
  defaultValue,
}: {
  label: string;
  name: string;
  options: string[];
  defaultValue?: string;
}) {
  return (
    <div>
      <label className="mb-1.5 block text-sm font-medium text-slate-700">{label}</label>
      <select
        name={name}
        defaultValue={defaultValue}
        className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm focus:border-violet-400 focus:ring-2 focus:ring-violet-100 focus:outline-none"
      >
        {options.map((o) => (
          <option key={o} value={o}>
            {o}
          </option>
        ))}
      </select>
    </div>
  );
}
