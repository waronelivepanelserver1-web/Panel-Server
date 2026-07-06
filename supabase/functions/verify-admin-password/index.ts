import 'jsr:@supabase/functions-js/edge-runtime.d.ts';

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders });
  }

  if (req.method !== 'POST') {
    return new Response(JSON.stringify({ success: false }), {
      status: 405,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });
  }

  try {
    const ADMIN_PASSWORD = Deno.env.get('ADMIN_PASSWORD');

    console.log('ADMIN PASSWORD EXISTS:', !!ADMIN_PASSWORD);

    if (!ADMIN_PASSWORD) {
      return new Response(JSON.stringify({ success: false, error: 'missing_secret' }), {
        status: 500,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    const body = await req.json();
    const password = typeof body?.password === 'string' ? body.password : '';
    const inputPassword = password.trim();
    const secret = ADMIN_PASSWORD.trim();

    if (inputPassword === secret) {
      return new Response(JSON.stringify({ success: true, role: 'admin' }), {
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    return new Response(JSON.stringify({ success: false }), {
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });
  } catch (error) {
    console.error('verify-admin-password error:', error);
    return new Response(JSON.stringify({ success: false }), {
      status: 400,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });
  }
});
