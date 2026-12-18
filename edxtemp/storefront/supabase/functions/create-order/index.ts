import { createClient } from 'npm:@supabase/supabase-js@2';

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders });
  }

  try {
    const { sku, buyerName, buyerEmail, buyerPhone, utmSource, utmCampaign, fbclid } = await req.json();

    if (!sku || !buyerName || !buyerEmail || !buyerPhone) {
      return new Response(JSON.stringify({ error: 'Missing required buyer details or SKU.' }), {
        status: 400,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    const supabase = createClient(
      Deno.env.get('SUPABASE_URL')!,
      Deno.env.get('SB_SECRET_KEY') || Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!
    );

    // 1. Fetch authoritative price from Postgres (never trust client price)
    const { data: product, error: prodErr } = await supabase
      .from('products')
      .select('sku, title, amount_paise, currency')
      .eq('sku', sku)
      .eq('active', true)
      .single();

    if (prodErr || !product) {
      return new Response(
        JSON.stringify({
          error: `Product lookup failed (${sku}): ${prodErr?.message || prodErr?.code || 'not found'}`,
        }),
        {
          status: 404,
          headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        }
      );
    }

    // 2. Create Razorpay Order
    const rpKeyId = Deno.env.get('RAZORPAY_KEY_ID')!;
    const rpKeySecret = Deno.env.get('RAZORPAY_KEY_SECRET')!;
    const authHeader = 'Basic ' + btoa(`${rpKeyId}:${rpKeySecret}`);

    const rpRes = await fetch('https://api.razorpay.com/v1/orders', {
      method: 'POST',
      headers: {
        Authorization: authHeader,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        amount: product.amount_paise,
        currency: product.currency,
        receipt: `rcpt_${Date.now()}`,
        notes: {
          sku: product.sku,
          buyer_email: buyerEmail,
          buyer_phone: buyerPhone,
        },
      }),
    });

    const rpOrder = await rpRes.json();
    if (!rpRes.ok || !rpOrder.id) {
      return new Response(JSON.stringify({ error: 'Razorpay order creation failed.', details: rpOrder }), {
        status: 502,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    // 3. Record pending order in Supabase Postgres
    const { data: orderRow, error: ordErr } = await supabase
      .from('orders')
      .insert({
        sku: product.sku,
        buyer_name: buyerName.trim(),
        buyer_email: buyerEmail.trim().toLowerCase(),
        buyer_phone: buyerPhone.trim(),
        amount_paise: product.amount_paise,
        currency: product.currency,
        razorpay_order_id: rpOrder.id,
        utm_source: utmSource || null,
        utm_campaign: utmCampaign || null,
        fbclid: fbclid || null,
        status: 'pending',
      })
      .select('id')
      .single();

    if (ordErr) {
      return new Response(JSON.stringify({ error: 'Could not save order.', details: ordErr }), {
        status: 500,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    return new Response(
      JSON.stringify({
        orderId: orderRow.id,
        razorpayOrderId: rpOrder.id,
        amountPaise: product.amount_paise,
        currency: product.currency,
        productTitle: product.title,
        razorpayKeyId: rpKeyId,
      }),
      { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );
  } catch (err) {
    return new Response(JSON.stringify({ error: String(err) }), {
      status: 500,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });
  }
});
