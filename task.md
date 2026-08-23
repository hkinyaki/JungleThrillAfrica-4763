# JTA — enquiry pipeline (save-first + WhatsApp handoff + Telegram ping)

Executing approved plan at /home/user/plan.md.

## Done (verified this session)
- [x] `bunx tsc --noEmit` → exit 0
- [x] `bunx oxlint src/web --deny-warnings` → 0 warnings, 0 errors
- [x] `bun run db:push` → applied; `enquiries` table confirmed via PRAGMA (17 cols)
- [x] Dev server on :4200 (tmux session `jta`)
- [x] 3-form submit test — safari / overland-waitlist / partner:
      all 200, row stored, `email_sent=1`, correct source, correct prefilled wa.me text
- [x] Failure test (broken RESEND_API_KEY): 200 + ok:true + whatsappUrl,
      row saved with `email_sent=0`; log shows Resend 401 caught, not thrown
- [x] Admin API gate: no key → 401, wrong key → 401, right key → 200 + rows
- [x] /studio/enquiries passphrase gate renders

## In progress
- [ ] Unlock /studio/enquiries in browser, verify list + badges render
- [ ] Restore RESEND_API_KEY from .env.bak, restart dev, clean retest
- [ ] Delete the 4 TEST rows from the DB
- [ ] `rm -rf dist && bunx vite build` → expect "Prerendered 31 routes";
      grep dist/sitemap.xml to confirm no /studio
- [ ] Re-run tsc + oxlint after any fix
- [ ] Commit + push to git@github.com:hkinyaki/JungleThrillAfrica-4763.git main
- [ ] Deliver preview

## Blocked on Hugo (ask_secrets at the end)
- TELEGRAM_BOT_TOKEN — create bot with @BotFather
- TELEGRAM_CHAT_ID — message the bot, then read chat id
- ENQUIRIES_ACCESS_KEY — real passphrase (currently a throwaway test value in .env)

## Notes / decisions
- NO WhatsApp Cloud API. Registering +255655260925 there removes it from the
  WhatsApp app on Hugo's phone. Telegram carries the instant ping instead.
- `pingPhone` no-ops returning false when Telegram vars are unset, so
  `ping_sent=0` on all tests so far is expected, not a defect.
- .env.bak holds the real RESEND_API_KEY during the failure test — MUST restore.
