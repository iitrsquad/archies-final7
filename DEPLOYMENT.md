# Archies Restro - Deployment Guide

## Pre-Deployment Checklist

### 1. Environment Variables
- [ ] All environment variables set in hosting platform (Vercel/Netlify)
- [ ] Supabase project is in production mode
- [ ] Database has seed data (tables, menu items, events)
- [ ] WhatsApp number updated in `lib/utils/whatsapp.ts`
- [ ] Admin credentials set (`ADMIN_USER`, `ADMIN_PASSWORD`)

### 2. Database Verification
- [ ] All RLS policies enabled and tested
- [ ] Tables created: `tables`, `bookings`, `menu_items`, `events`
- [ ] Seed data inserted (at least 3-5 items per table)
- [ ] No test/dummy data in production database

### 3. Content Updates
- [ ] Update phone number in Footer (`components/sections/Footer.tsx`)
- [ ] Update WhatsApp number in `lib/utils/whatsapp.ts`
- [ ] Update business hours in Footer
- [ ] Update address in Footer and structured data
- [ ] Add real images (replace Unsplash URLs)
- [ ] Update sitemap domain in `app/sitemap.ts`

### 4. Code Quality
- [ ] Run `npm run build` successfully
- [ ] Run `npm run lint` - no errors
- [ ] No console.log statements in production code
- [ ] No TODO comments left in critical files

### 5. Performance & SEO
- [ ] Lighthouse score > 85 (Performance)
- [ ] Lighthouse score > 90 (SEO)
- [ ] All images optimized
- [ ] Metadata verified on all pages

---

## Deployment Steps (Vercel)

### Step 1: Push to GitHub
```bash
git init
git add .
git commit -m "Initial commit - Archies Restro MVP"
git branch -M main
git remote add origin your-repo-url
git push -u origin main
```

### Step 2: Deploy to Vercel
1. Go to https://vercel.com
2. Click "Add New Project"
3. Import your GitHub repository
4. Configure environment variables:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - `SUPABASE_SERVICE_ROLE_KEY`
   - `ADMIN_USER`
   - `ADMIN_PASSWORD`
5. Click "Deploy"

### Step 3: Post-Deployment
1. Test all pages on production URL
2. Test booking flow end-to-end
3. Verify WhatsApp link works
4. Check mobile responsiveness
5. Run Lighthouse audit on production

---

## Environment Variables

### Development (.env.local)
```env
NEXT_PUBLIC_SUPABASE_URL=your_dev_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_dev_anon_key
SUPABASE_SERVICE_ROLE_KEY=your_dev_service_key
ADMIN_USER=admin
ADMIN_PASSWORD=change_me_now
```

### Production (Vercel Dashboard)
Same variables but with production Supabase credentials.

---

## Post-Launch Checklist

### Immediate (Day 1)
- [ ] Test full booking flow on production
- [ ] Verify WhatsApp messages send correctly
- [ ] Check all navigation links work
- [ ] Test on iPhone and Android
- [ ] Share with 5 test users for feedback

### Week 1
- [ ] Monitor Supabase logs for errors
- [ ] Check booking submissions
- [ ] Gather user feedback
- [ ] Fix any reported bugs

### Month 1
- [ ] Review Google Analytics (if integrated)
- [ ] Analyze booking patterns
- [ ] Update menu based on popularity
- [ ] Plan feature additions

---

## Rollback Plan

If production has critical issues:

1. Go to Vercel Dashboard → Deployments
2. Find last working deployment
3. Click "..." → "Promote to Production"
4. Fix issues locally
5. Redeploy when ready

---

## Support Contacts

- **Developer**: [Your Email]
- **Supabase Support**: https://supabase.com/support
- **Vercel Support**: https://vercel.com/support

---

## Known Limitations (MVP)

- No online payment integration
- No user accounts/login
- No admin dashboard (use Supabase Studio)
- WhatsApp confirmation is manual
- No email notifications

## Planned Features (Post-MVP)

- Online payment integration
- Admin dashboard for bookings
- Email confirmations
- Loyalty program
- Instagram feed integration
