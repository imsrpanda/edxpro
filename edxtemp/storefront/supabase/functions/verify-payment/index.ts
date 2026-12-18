import { createClient } from 'npm:@supabase/supabase-js@2';

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

async function hmacSha256Hex(secret: string, payload: string): Promise<string> {
  const enc = new TextEncoder();
  const key = await crypto.subtle.importKey(
    'raw',
    enc.encode(secret),
    { name: 'HMAC', hash: 'SHA-256' },
    false,
    ['sign']
  );
  const sig = await crypto.subtle.sign('HMAC', key, enc.encode(payload));
  return [...new Uint8Array(sig)].map((b) => b.toString(16).padStart(2, '0')).join('');
}

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders });
  }

  try {
    const { razorpay_order_id, razorpay_payment_id, razorpay_signature } = await req.json();
    if (!razorpay_order_id || !razorpay_payment_id || !razorpay_signature) {
      return new Response(JSON.stringify({ error: 'Incomplete payment verification payload.' }), {
        status: 400,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    // 1. Verify Razorpay HMAC-SHA256 signature
    const secret = Deno.env.get('RAZORPAY_KEY_SECRET')!;
    const expectedSig = await hmacSha256Hex(secret, `${razorpay_order_id}|${razorpay_payment_id}`);
    if (expectedSig !== razorpay_signature) {
      return new Response(JSON.stringify({ error: 'Invalid payment signature.' }), {
        status: 403,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    const supabase = createClient(
      Deno.env.get('SUPABASE_URL')!,
      Deno.env.get('SB_SECRET_KEY') || Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!
    );

    // 2. Mark order paid & fetch purchased product files
    const { data: order, error: updErr } = await supabase
      .from('orders')
      .update({
        status: 'paid',
        razorpay_payment_id,
        paid_at: new Date().toISOString(),
      })
      .eq('razorpay_order_id', razorpay_order_id)
      .select('id, sku, buyer_name, buyer_email, amount_paise, products(title, files)')
      .single();

    if (updErr || !order) {
      return new Response(JSON.stringify({ error: 'Order not found.' }), {
        status: 404,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    // 3. Mint 24-hour signed download URLs from private 'workbooks' Storage bucket
    const product = order.products as { title: string; files: Array<{ label: string; storage_path: string; lang: string }> };
    const downloads = [];
    for (const file of product.files) {
      const { data: signed, error: signErr } = await supabase.storage
        .from('workbooks')
        .createSignedUrl(file.storage_path, 60 * 60 * 24, { download: file.label });

      if (!signErr && signed?.signedUrl) {
        downloads.push({
          label: file.label,
          lang: file.lang,
          url: signed.signedUrl,
        });
      }
    }

    return new Response(
      JSON.stringify({
        verified: true,
        orderId: order.id,
        productTitle: product.title,
        amountInr: order.amount_paise / 100,
        buyerName: order.buyer_name,
        downloads,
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
