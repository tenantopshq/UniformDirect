import { z } from "zod";

export const contactFormSchema = z.object({
  name: z.string().trim().min(2, "Enter your full name.").max(120),
  email: z.string().trim().email("Enter a valid work email."),
  organisation: z.string().trim().min(2, "Enter your organisation.").max(160),
  role: z.string().trim().min(2, "Enter your role.").max(120),
  country: z.string().trim().min(2, "Enter your country.").max(120),
  subject: z.string().trim().min(2, "Enter a subject.").max(160),
  message: z.string().trim().min(10, "Add a short message.").max(4000),
  company: z.string().max(0, "Spam check failed.").optional().default(""),
});

export type ContactFormValues = z.infer<typeof contactFormSchema>;

export const pilotFormSchema = z.object({
  fullName: z.string().trim().min(2, "Enter your full name.").max(120),
  workEmail: z.string().trim().email("Enter a valid work email."),
  institutionName: z.string().trim().min(2, "Enter your institution name.").max(160),
  country: z.string().trim().min(2, "Enter your country.").max(120),
  city: z.string().trim().min(2, "Enter your city.").max(120),
  role: z.string().trim().min(2, "Enter your role.").max(120),
  institutionType: z.string().trim().min(2, "Select an institution type.").max(160),
  population: z.string().trim().min(1, "Enter an approximate population.").max(60),
  currentArrangement: z.string().trim().min(2, "Tell us about your current arrangement.").max(2000),
  biggestChallenge: z.string().trim().min(2, "Tell us your biggest challenge.").max(2000),
  reviewTimeline: z.string().trim().min(1, "Select a timeline.").max(120),
  message: z.string().trim().max(4000).optional().default(""),
  consent: z.literal(true, {
    errorMap: () => ({ message: "Please confirm you are happy for us to contact you." }),
  }),
  company: z.string().max(0, "Spam check failed.").optional().default(""),
});

export type PilotFormValues = z.infer<typeof pilotFormSchema>;
