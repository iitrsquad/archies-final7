# Production Launch Checklist - Archies Restro

## Critical Items (DO NOT SKIP)

### Database & Backend
- [ ] Supabase project in production mode (not dev)
- [ ] All RLS policies enabled
- [ ] Database seeded with real data:
  - [ ] At least 5 menu items
  - [ ] At least 2-3 tables/cabins
  - [ ] At least 1 upcoming event
- [ ] Test booking creation works
- [ ] Verify no test data in production

### Contact Information
- [ ] WhatsApp number updated in `lib/utils/whatsapp.ts`
  - Current: `919760245340`
  - Update to: `91__________`
- [ ] Phone number in Footer updated
  - File: `components/sections/Footer.tsx`
  - Line: `+91 97602 45340`
- [ ] Business hours accurate in Footer
- [ ] Address correct in Footer

### Admin Panel
- [ ] Admin credentials set (`ADMIN_USER`, `ADMIN_PASSWORD`)
- [ ] Admin access tested at `/admin`
- [ ] Menu items can be added/hidden/deleted

### Domain & Hosting
- [ ] Domain configured (if using custom domain)
- [ ] SSL certificate active (HTTPS)
- [ ] Sitemap domain updated in `app/sitemap.ts`
  - Current: `https://archiesrestro.com`
  - Update to: Your actual domain

### Environment Variables (Vercel)
- [ ] `NEXT_PUBLIC_SUPABASE_URL` set
- [ ] `NEXT_PUBLIC_SUPABASE_ANON_KEY` set
- [ ] `SUPABASE_SERVICE_ROLE_KEY` set (keep secret!)
- [ ] `ADMIN_USER` set
- [ ] `ADMIN_PASSWORD` set

### Testing
- [ ] Build succeeds: `npm run build`
- [ ] No TypeScript errors: `npm run type-check`
- [ ] No lint errors: `npm run lint`
- [ ] All pages load on localhost:3000
- [ ] Booking flow works end-to-end
- [ ] WhatsApp link generates correctly

### Content
- [ ] Replace placeholder images with real photos
- [ ] Verify all menu prices are correct
- [ ] Check all text for typos
- [ ] Verify student offers are current
- [ ] Update events with real dates

### Performance
- [ ] Run Lighthouse audit (Production URL)
  - Performance: ___/100 (target: >85)
  - SEO: ___/100 (target: >90)
  - Accessibility: ___/100 (target: >85)
- [ ] Test on slow 3G network
- [ ] Test on mobile device (real device, not just devtools)

---

## Day 1 After Launch

- [ ] Monitor for 404 errors
- [ ] Check Supabase logs for database errors
- [ ] Verify first booking submission works
- [ ] Test WhatsApp confirmation flow with real booking
- [ ] Check mobile experience on iOS and Android
- [ ] Ask 3 friends to test and report issues

---

## Week 1 After Launch

- [ ] Review all bookings received
- [ ] Check for any user-reported bugs
- [ ] Monitor page load times
- [ ] Gather feedback from first customers
- [ ] Plan first iteration based on feedback

---

## Critical Files to Review Before Deploy

1. `lib/utils/whatsapp.ts` - WhatsApp number
2. `components/sections/Footer.tsx` - Contact info
3. `app/sitemap.ts` - Domain URL
4. `.env.local` - Verify production credentials
5. All metadata in page files - Verify URLs
6. `middleware.ts` - Admin protection

---

## Emergency Contacts

- **Developer**: [Your contact]
- **Hosting (Vercel)**: https://vercel.com/support
- **Database (Supabase)**: https://supabase.com/support
