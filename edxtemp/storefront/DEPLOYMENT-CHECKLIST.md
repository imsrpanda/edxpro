# Deployment & Launch Action Checklist (Supabase + Razorpay + Meta Ads)

Everything in `edxtemp/storefront/` is built and ready. Because your workspace has no live Supabase or Razorpay credentials yet, follow these quick steps to take the storefront live:

---

## Step 1: Create Your Free Supabase Project (5 Mins)
1. Go to [supabase.com](https://supabase.com) → **New Project** (select **Mumbai / ap-south-1** region for fastest Indian load times).
2. Open **SQL Editor** → paste and run the entire contents of `edxtemp/storefront/supabase/schema.sql`.
   - This creates your `products` table (with the 3 pairs at `₹199` and the Mega Bundle at `₹249`), secure `orders` table (RLS locked), and private `workbooks` Storage bucket.
3. Open **Storage** → `workbooks` bucket (keep it **Private**) → upload these exact 6 PDF files from `edxtemp/`:
   - `60-Days-of-Brain-Gains-Workbook.pdf`
   - `Hindi-Book1-60-Days-Brain-Gains.pdf`
   - `60-Days-of-Big-Feelings-Taming-Workbook.pdf`
   - `Hindi-Book2-60-Days-Big-Feelings-Taming.pdf`
   - `60-Days-of-Little-CEO-Training-Workbook.pdf`
   - `Hindi-Book3-60-Days-Little-CEO.pdf`

---

## Step 2: Set Up Razorpay (UPI / GPay / Cards in INR)
1. Sign in to [dashboard.razorpay.com](https://dashboard.razorpay.com) → **Account & Settings → API Keys** → generate your **Key ID** and **Key Secret** (start with Test Mode keys, then switch to Live Mode after 1 test purchase!).
2. *(Recommended backup)* Under **Webhooks**, add a webhook pointing to:
   `https://<YOUR-PROJECT-REF>.supabase.co/functions/v1/razorpay-webhook`
   with events `payment.captured` and `order.paid`.

---

## Step 3: Deploy the 3 Supabase Edge Functions (3 Mins)
Run these commands from `edxtemp/storefront/` using the Supabase CLI:
```bash
supabase login
supabase link --project-ref <YOUR-PROJECT-REF>

supabase secrets set RAZORPAY_KEY_ID=rzp_live_xxxxx RAZORPAY_KEY_SECRET=xxxxx RAZORPAY_WEBHOOK_SECRET=xxxxx

supabase functions deploy create-order --no-verify-jwt
supabase functions deploy verify-payment --no-verify-jwt
supabase functions deploy razorpay-webhook --no-verify-jwt
```

---

## Step 4: Connect Keys in `config.js` & Host the Landing Page
1. Edit `edxtemp/storefront/config.js`:
   - Set `SUPABASE_URL` (from Supabase **Settings → API**)
   - Set `SUPABASE_ANON_KEY` (the `anon` public key)
   - Set `META_PIXEL_ID` (from Meta Events Manager)
2. Deploy `edxtemp/storefront/` for free on **Vercel**, **Netlify**, or **Cloudflare Pages** (drag-and-drop the `storefront` folder or deploy via CLI!).
3. Test 1 purchase in Razorpay Test Mode, verify the signed PDF download links appear immediately, then switch Razorpay keys to Live and launch your Meta Ad pointing to your live URL!
