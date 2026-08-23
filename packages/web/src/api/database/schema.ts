import { sqliteTable, text, integer } from "drizzle-orm/sqlite-core"

/**
 * Enquiries — every lead that comes through any form on the site.
 *
 * This table is written BEFORE any notification is attempted, so a Resend
 * outage or a Telegram failure can never lose a lead. The *Sent flags record
 * which notifications actually made it out.
 */
export const enquiries = sqliteTable("enquiries", {
  id: text("id").primaryKey(),
  createdAt: integer("created_at", { mode: "timestamp" })
    .notNull()
    .$defaultFn(() => new Date()),

  // "" = safari enquiry, "partner-enquiry", "overland-waitlist"
  source: text("source").notNull().default(""),

  name: text("name").notNull(),
  email: text("email").notNull(),
  contact: text("contact").notNull().default(""),

  travelDate: text("travel_date").notNull().default(""),
  groupSize: text("group_size").notNull().default(""),
  message: text("message").notNull().default(""),

  journeyTitle: text("journey_title").notNull().default(""),
  journeySummary: text("journey_summary").notNull().default(""),

  // partner-form only
  agency: text("agency").notNull().default(""),
  country: text("country").notNull().default(""),

  // delivery outcomes
  emailSent: integer("email_sent", { mode: "boolean" }).notNull().default(false),
  pingSent: integer("ping_sent", { mode: "boolean" }).notNull().default(false),
  whatsappOpened: integer("whatsapp_opened", { mode: "boolean" })
    .notNull()
    .default(false),

  // your own pipeline tracking
  status: text("status").notNull().default("new"),
})
