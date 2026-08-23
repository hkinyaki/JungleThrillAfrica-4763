import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import {
  Loader2,
  AlertCircle,
  Lock,
  Mail,
  MessageCircle,
  Check,
  X,
  RefreshCw,
} from "lucide-react";
import Seo from "../../components/seo";
import { api } from "../../lib/api";

interface EnquiryRow {
  id: string;
  createdAt: string | number;
  source: string;
  name: string;
  email: string;
  contact: string;
  travelDate: string;
  groupSize: string;
  message: string;
  journeyTitle: string;
  journeySummary: string;
  agency: string;
  country: string;
  emailSent: boolean;
  pingSent: boolean;
  whatsappOpened: boolean;
  status: string;
}

const STORAGE_KEY = "jta_enquiries_key";

function sourceLabel(source: string) {
  if (source === "partner-enquiry") return "Partner";
  if (source === "overland-waitlist") return "Overland";
  return "Safari";
}

function sourceColor(source: string) {
  if (source === "partner-enquiry") return "bg-blue-500/15 text-blue-300";
  if (source === "overland-waitlist") return "bg-amber-500/15 text-amber-300";
  return "bg-green-500/15 text-green-300";
}

function Badge({ ok, label }: { ok: boolean; label: string }) {
  return (
    <span
      className={`inline-flex items-center gap-1 px-2 py-0.5 text-[10px] tracking-wide uppercase ${
        ok ? "bg-green-500/15 text-green-300" : "bg-red-500/15 text-red-300"
      }`}
      title={ok ? `${label}: yes` : `${label}: no`}
    >
      {ok ? <Check size={10} /> : <X size={10} />}
      {label}
    </span>
  );
}

function formatDate(value: string | number) {
  const d = new Date(typeof value === "number" ? value : Date.parse(value));
  if (Number.isNaN(d.getTime())) return "—";
  return d.toLocaleString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

export default function StudioEnquiriesPage() {
  const [keyInput, setKeyInput] = useState("");
  const [accessKey, setAccessKey] = useState(() =>
    typeof window === "undefined"
      ? ""
      : (window.localStorage.getItem(STORAGE_KEY) ?? ""),
  );

  const query = useQuery({
    queryKey: ["enquiries", accessKey],
    enabled: accessKey.length > 0,
    queryFn: async () => {
      const res = await api.enquiries.$get({ query: { key: accessKey } });
      const data = (await res.json()) as {
        ok: boolean;
        error?: string;
        enquiries?: EnquiryRow[];
      };
      if (!res.ok || !data.ok) {
        throw new Error(data.error || "Could not load enquiries.");
      }
      return data.enquiries ?? [];
    },
    retry: false,
  });

  const handleUnlock = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = keyInput.trim();
    if (!trimmed) return;
    window.localStorage.setItem(STORAGE_KEY, trimmed);
    setAccessKey(trimmed);
  };

  const handleLock = () => {
    window.localStorage.removeItem(STORAGE_KEY);
    setAccessKey("");
    setKeyInput("");
  };

  const rows = query.data ?? [];

  return (
    <div className="min-h-screen bg-dark">
      <Seo
        title="Enquiries — Studio"
        description="Private enquiry log."
        path="/studio/enquiries"
        noindex
      />

      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16">
        <div className="flex items-center justify-between mb-10 gap-4 flex-wrap">
          <div>
            <p className="text-gold text-xs tracking-[0.3em] uppercase mb-2">
              Studio
            </p>
            <h1 className="font-display text-3xl font-bold text-cream">
              Enquiry Log
            </h1>
          </div>
          {accessKey && (
            <div className="flex items-center gap-3">
              <button
                onClick={() => query.refetch()}
                className="inline-flex items-center gap-2 px-4 py-2 border border-white/10 text-cream/70 text-sm hover:border-gold/40 transition-colors"
              >
                <RefreshCw
                  size={14}
                  className={query.isFetching ? "animate-spin" : ""}
                />
                Refresh
              </button>
              <button
                onClick={handleLock}
                className="text-cream/40 text-sm underline hover:text-cream/70"
              >
                Lock
              </button>
            </div>
          )}
        </div>

        {/* ===== Passphrase gate ===== */}
        {!accessKey && (
          <form
            onSubmit={handleUnlock}
            className="max-w-sm p-8 bg-surface border border-white/10"
          >
            <div className="w-12 h-12 mb-5 rounded-full bg-gold/10 flex items-center justify-center">
              <Lock size={20} className="text-gold" />
            </div>
            <h2 className="font-display text-xl font-bold text-cream mb-2">
              Private
            </h2>
            <p className="text-cream/50 text-sm mb-6">
              Enter the passphrase to view enquiries.
            </p>
            <input
              type="password"
              value={keyInput}
              onChange={(e) => setKeyInput(e.target.value)}
              aria-label="Access passphrase"
              placeholder="Passphrase"
              className="w-full bg-dark border border-white/10 px-4 py-3 text-cream placeholder-cream/20 focus:border-gold focus:outline-none transition-colors text-sm mb-4"
            />
            <button
              type="submit"
              className="w-full px-6 py-3 bg-gold text-dark font-semibold text-sm hover:bg-gold/90 transition-colors"
            >
              Unlock
            </button>
          </form>
        )}

        {/* ===== States ===== */}
        {accessKey && query.isPending && (
          <div className="flex items-center gap-3 text-cream/50 text-sm">
            <Loader2 size={16} className="animate-spin" />
            Loading enquiries…
          </div>
        )}

        {accessKey && query.isError && (
          <div className="max-w-md p-6 bg-red-500/10 border border-red-500/30">
            <div className="flex items-start gap-3">
              <AlertCircle size={18} className="text-red-400 shrink-0 mt-0.5" />
              <div>
                <p className="text-red-300 text-sm font-medium mb-1">
                  {query.error instanceof Error
                    ? query.error.message
                    : "Something went wrong."}
                </p>
                <button
                  onClick={handleLock}
                  className="text-cream/50 text-xs underline"
                >
                  Try a different passphrase
                </button>
              </div>
            </div>
          </div>
        )}

        {accessKey && query.isSuccess && rows.length === 0 && (
          <p className="text-cream/40 text-sm">
            No enquiries yet. They&rsquo;ll appear here the moment someone
            submits a form.
          </p>
        )}

        {/* ===== Table ===== */}
        {accessKey && query.isSuccess && rows.length > 0 && (
          <>
            <p className="text-cream/40 text-sm mb-6">
              {rows.length} enquir{rows.length === 1 ? "y" : "ies"}, newest
              first.
            </p>
            <div className="space-y-4">
              {rows.map((row) => {
                const digits = row.contact.replace(/[^0-9]/g, "");
                return (
                  <div
                    key={row.id}
                    className="p-5 bg-surface border border-white/10"
                  >
                    <div className="flex items-start justify-between gap-4 flex-wrap mb-3">
                      <div>
                        <div className="flex items-center gap-3 mb-1 flex-wrap">
                          <span
                            className={`px-2 py-0.5 text-[10px] tracking-wide uppercase ${sourceColor(row.source)}`}
                          >
                            {sourceLabel(row.source)}
                          </span>
                          <h3 className="text-cream font-semibold">
                            {row.name}
                          </h3>
                          {row.agency && (
                            <span className="text-cream/50 text-sm">
                              · {row.agency}
                            </span>
                          )}
                        </div>
                        <p className="text-cream/40 text-xs">
                          {formatDate(row.createdAt)}
                        </p>
                      </div>
                      <div className="flex items-center gap-2 flex-wrap">
                        <Badge ok={row.emailSent} label="Email" />
                        <Badge ok={row.pingSent} label="Ping" />
                        <Badge ok={row.whatsappOpened} label="WhatsApp" />
                      </div>
                    </div>

                    {row.journeyTitle && (
                      <p className="text-gold/80 text-sm mb-2">
                        {row.journeyTitle}
                      </p>
                    )}

                    <div className="flex flex-wrap gap-x-6 gap-y-1 text-cream/60 text-sm mb-3">
                      <span>{row.email}</span>
                      {row.contact && <span>{row.contact}</span>}
                      {row.travelDate && <span>Dates: {row.travelDate}</span>}
                      {row.groupSize && <span>Group: {row.groupSize}</span>}
                      {row.country && <span>Market: {row.country}</span>}
                    </div>

                    {row.message && (
                      <p className="text-cream/50 text-sm italic leading-relaxed mb-4 whitespace-pre-line">
                        &ldquo;{row.message}&rdquo;
                      </p>
                    )}

                    <div className="flex items-center gap-3 flex-wrap">
                      {digits.length >= 9 && (
                        <a
                          href={`https://wa.me/${digits}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 px-3 py-1.5 bg-green-500/15 text-green-300 text-xs hover:bg-green-500/25 transition-colors"
                        >
                          <MessageCircle size={12} />
                          WhatsApp
                        </a>
                      )}
                      <a
                        href={`mailto:${row.email}`}
                        className="inline-flex items-center gap-2 px-3 py-1.5 bg-gold/15 text-gold text-xs hover:bg-gold/25 transition-colors"
                      >
                        <Mail size={12} />
                        Reply
                      </a>
                    </div>
                  </div>
                );
              })}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
