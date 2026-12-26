// server.js — Jesus Only Saves API (ESM)
// Express + Stripe Checkout
import dotenv from 'dotenv';
dotenv.config({ path: '.env.local' });

import express from 'express';
import Stripe from 'stripe';

const app = express();
const port = process.env.PORT || 3000;
const siteUrl = (process.env.SITE_URL || 'http://localhost:5173').replace(/\/$/, '');

// ---------------------------------------------------------------------------
// Stripe key + startup guard
// ---------------------------------------------------------------------------
const stripeKey = process.env.STRIPE_SECRET_KEY ?? '';
const isLiveKey = /^(sk|rk)_live/.test(stripeKey);   // covers sk_live_ AND rk_live_
const isTestKey = /^(sk|rk)_test/.test(stripeKey);

if (!stripeKey) {
  console.error('❌ STRIPE_SECRET_KEY is missing from .env.local. Refusing to start.');
  process.exit(1);
}
if (!isLiveKey && !isTestKey) {
  console.error('❌ Unrecognised key prefix. Expected sk_test_ / rk_test_ / sk_live_ / rk_live_.');
  process.exit(1);
}
if (isLiveKey && process.env.NODE_ENV !== 'production') {
  console.error('❌ LIVE Stripe key loaded in development. Refusing to start.');
  console.error('   Put a test key (sk_test_ or rk_test_) in .env.local.');
  process.exit(1);
}

const stripe = new Stripe(stripeKey);

// ---------------------------------------------------------------------------
// CORS
// ---------------------------------------------------------------------------
const allowedOrigins = (process.env.CORS_ORIGIN || siteUrl)
  .split(',')
  .map((o) => o.trim())
  .filter(Boolean);

app.use((req, res, next) => {
  const origin = req.headers.origin;
  const allowAny = allowedOrigins.includes('*');
  if (origin && (allowAny || allowedOrigins.includes(origin))) {
    res.header('Access-Control-Allow-Origin', allowAny ? '*' : origin);
    res.header('Vary', 'Origin');
  }
  res.header('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.header('Access-Control-Allow-Headers', 'Content-Type');
  if (req.method === 'OPTIONS') return res.sendStatus(204);
  next();
});

// ---------------------------------------------------------------------------
// Webhook — MUST be registered before express.json()
// ---------------------------------------------------------------------------
app.post('/api/webhook', express.raw({ type: 'application/json' }), (req, res) => {
  const secret = process.env.STRIPE_WEBHOOK_SECRET;
  if (!secret) {
    console.error('⚠️  Webhook hit but STRIPE_WEBHOOK_SECRET is not set.');
    return res.status(503).json({ error: 'Webhook secret not configured' });
  }

  const signature = req.headers['stripe-signature'];
  let event;
  try {
    event = stripe.webhooks.constructEvent(req.body, signature, secret);
  } catch (err) {
    console.error(`⚠️  Webhook signature verification failed: ${err.message}`);
    return res.status(400).send(`Webhook Error: ${err.message}`);
  }

  switch (event.type) {
    case 'checkout.session.completed': {
      const s = event.data.object;
      console.log('💰 checkout.session.completed', {
        id: s.id,
        mode: s.mode,
        amount: s.amount_total,
        email: s.customer_details?.email ?? null,
        livemode: event.livemode,
      });
      // TODO: fulfil the order / send email / save to DB here.
      break;
    }
    case 'invoice.paid': {
      const inv = event.data.object;
      console.log('🔁 invoice.paid', { id: inv.id, amount: inv.amount_paid });
      break;
    }
    case 'customer.subscription.deleted': {
      console.log('🛑 subscription cancelled', event.data.object.id);
      break;
    }
    default:
      console.log(`ℹ️  Unhandled event type: ${event.type}`);
  }

  res.json({ received: true });
});

// ---------------------------------------------------------------------------
// JSON body parsing
// ---------------------------------------------------------------------------
app.use(express.json());

// ---------------------------------------------------------------------------
// Health check
// ---------------------------------------------------------------------------
app.get('/api/health', (req, res) => {
  res.json({
    ok: true,
    testMode: !isLiveKey && isTestKey,
    keyPrefix: stripeKey.slice(0, 8),
    webhookConfigured: Boolean(process.env.STRIPE_WEBHOOK_SECRET),
    siteUrl,
  });
});

// ---------------------------------------------------------------------------
// Checkout session
// ---------------------------------------------------------------------------
app.post('/api/create-checkout-session', async (req, res) => {
  try {
    const amount = Number(req.body?.amount);
    const frequency = String(req.body?.frequency || 'one_time').toLowerCase();
    const isMonthly = frequency === 'monthly' || frequency === 'month';

    if (!Number.isFinite(amount) || amount < 1 || amount > 1000) {
      return res.status(400).json({ error: 'Invalid amount' });
    }

    const lineItem = {
      quantity: 1,
      price_data: {
        currency: 'usd',
        unit_amount: Math.round(amount * 100),
        product_data: { name: 'Donation to Jesus Only Saves' },
        ...(isMonthly ? { recurring: { interval: 'month' } } : {}),
      },
    };

    const session = await stripe.checkout.sessions.create({
      mode: isMonthly ? 'subscription' : 'payment',
      line_items: [lineItem],
      success_url: `${siteUrl}/thank-you?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${siteUrl}/`,
      metadata: { amount: String(amount), frequency: isMonthly ? 'monthly' : 'one_time' },
    });

    console.log(`🧾 created ${session.id.slice(0, 12)}… (${isMonthly ? 'monthly' : 'one-time'} $${amount})`);
    res.json({ id: session.id, url: session.url });
  } catch (err) {
    console.error('❌ create-checkout-session failed:', err.message);
    res.status(500).json({ error: 'Unable to create checkout session' });
  }
});

// ---------------------------------------------------------------------------
// 404 + error handler
// ---------------------------------------------------------------------------
app.use((req, res) => res.status(404).json({ error: 'Not found' }));

app.use((err, req, res, next) => {
  console.error('❌ Unhandled error:', err);
  res.status(500).json({ error: 'Internal server error' });
});

// ---------------------------------------------------------------------------
// Start
// ---------------------------------------------------------------------------
app.listen(port, () => {
  console.log(`✅ API running at http://localhost:${port}`);
  console.log(`   Site URL: ${siteUrl}`);
  console.log(`🔑 key prefix: ${stripeKey.slice(0, 8)} | length: ${stripeKey.length}`);
  console.log(`   Mode: ${isLiveKey ? '🔴 LIVE' : '🧪 TEST'}`);
  console.log(`   Webhook secret: ${process.env.STRIPE_WEBHOOK_SECRET ? 'set' : 'MISSING'}`);
  console.log(`   Allowed origins: ${allowedOrigins.join(', ')}`);
});