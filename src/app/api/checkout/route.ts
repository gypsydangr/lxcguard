import { NextRequest, NextResponse } from 'next/server';
import { stripe } from '@/lib/stripe';

export async function POST(req: NextRequest) {
  try {
    const origin = req.headers.get('origin') || process.env.NEXT_PUBLIC_APP_URL || 'https://lxcguard.dev';
    const body = await req.json().catch(() => ({}));
    const tier = body.tier || 'single';

    let amount = 1499; // $14.99 Single Node
    let productName = 'LXC Guard - Single Node License ($14.99)';
    let productDesc = 'Turnkey script kit: LXC journal caps, cluster auditor, and host storage watchdog with Webhook alerts.';

    if (tier === 'cluster') {
      amount = 3999; // $39.99 MSP Cluster Pack
      productName = 'LXC Guard - Multi-Node MSP Cluster Pack ($39.99)';
      productDesc = 'Includes Ansible multi-node cluster playbook, ZFS autotrim watchdog, and custom Discord/Slack/Telegram alert integration.';
    } else if (tier === 'enterprise') {
      amount = 7999; // $79.99 Enterprise Bundle
      productName = 'LXC Guard - Enterprise Security & Storage Bundle ($79.99)';
      productDesc = 'Full LXC Panic Shield + Ansible Playbook + ZFS TRIM Watchdog + Authentik Zero-Trust Hardening Blueprint.';
    }

    const session = await stripe.checkout.sessions.create({
      payment_method_types: ['card'],
      line_items: [
        {
          price_data: {
            currency: 'usd',
            product_data: {
              name: productName,
              description: productDesc,
            },
            unit_amount: amount,
          },
          quantity: 1,
        },
      ],
      mode: 'payment',
      success_url: `${origin}/?success=true&session_id={CHECKOUT_SESSION_ID}&tier=${tier}`,
      cancel_url: `${origin}/?canceled=true`,
      metadata: {
        product: 'lxcguard',
        tier: tier,
      },
    });

    return NextResponse.json({ url: session.url });
  } catch (error: any) {
    console.error('Stripe Checkout Error:', error);
    return NextResponse.json(
      { error: error.message || 'Failed to create checkout session' },
      { status: 500 }
    );
  }
}
