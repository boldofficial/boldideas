import { NextResponse } from 'next/server';
import { getStripe } from '@/lib/stripe';
import { auth } from '@/lib/auth';
import { getPricingForService } from '@/data/pricing';
import { createPurchase, updatePurchaseStripeSession } from '@/actions/purchases';

export async function POST(req: Request) {
  try {
    const body = await req.json();
    // Prices, the package name and the buyer's account are never taken from the
    // request body: anyone can edit it. Only the identifiers and contact details are.
    const {
      serviceSlug: requestedService,
      packageSlug: requestedPackage,
      customerName,
      customerEmail,
      customerPhone,
    } = body;

    if (!requestedService || !requestedPackage || !customerName || !customerEmail) {
      return NextResponse.json(
        { error: 'Missing required fields: serviceSlug, packageSlug, customerName, customerEmail' },
        { status: 400 }
      );
    }

    // Look the package up inside the service it was offered under, so a slug
    // cannot be paired with a different service's name or price.
    const service = getPricingForService(String(requestedService));
    const pkg = service?.packages.find((p) => p.slug === String(requestedPackage));

    if (!service || !pkg) {
      return NextResponse.json({ error: 'Unknown package' }, { status: 400 });
    }

    const serviceSlug = service.serviceSlug;
    const packageSlug = pkg.slug;
    const packageName = pkg.name;
    const setupAmount = pkg.oneTimePrice;
    const recurringAmount = pkg.monthlyPrice;

    // Quote-only packages (no fixed price) cannot be bought through checkout.
    if (!setupAmount && !recurringAmount) {
      return NextResponse.json(
        { error: 'This package is priced by quote. Please request a call back.' },
        { status: 400 }
      );
    }

    // Link the purchase to an account only from the signed-in session.
    const authSession = await auth.api.getSession({ headers: req.headers });
    const userId = authSession?.user?.id ?? null;

    const isRecurring = recurringAmount > 0;
    const initialChargeAmount = isRecurring ? setupAmount + recurringAmount : setupAmount;
    const metadata = {
      type: 'website_purchase',
      serviceSlug,
      packageName,
      packageSlug,
    };

    const lineItems: any[] = isRecurring
      ? [
          ...(setupAmount > 0
            ? [{
                price_data: {
                  currency: 'usd',
                  product_data: {
                    name: `${packageName} setup - ${serviceSlug.replace(/-/g, ' ')}`,
                    description: 'One-time Bold Ideas setup fee',
                  },
                  unit_amount: Math.round(setupAmount * 100),
                },
                quantity: 1,
              }]
            : []),
          {
            price_data: {
              currency: 'usd',
              product_data: {
                name: `${packageName} monthly care - ${serviceSlug.replace(/-/g, ' ')}`,
                description: 'Bold Ideas recurring monthly service',
              },
              unit_amount: Math.round(recurringAmount * 100),
              recurring: {
                interval: 'month',
              },
            },
            quantity: 1,
          },
        ]
      : [
          {
            price_data: {
              currency: 'usd',
              product_data: {
                name: `${packageName} - ${serviceSlug.replace(/-/g, ' ')}`,
                description: 'Bold Ideas productized package',
              },
              unit_amount: Math.round(setupAmount * 100),
            },
            quantity: 1,
          },
        ];

    const { success, id: purchaseId } = await createPurchase({
      serviceSlug,
      packageName,
      amount: String(initialChargeAmount),
      customerName,
      customerEmail,
      customerPhone: customerPhone || undefined,
      userId: userId || null,
    });

    if (!success || !purchaseId) {
      return NextResponse.json({ error: 'Failed to create purchase record' }, { status: 500 });
    }

    const fullMetadata = {
      ...metadata,
      purchaseId,
    };

    const session = await getStripe().checkout.sessions.create({
      payment_method_types: ['card'],
      mode: isRecurring ? 'subscription' : 'payment',
      line_items: lineItems,
      customer_email: customerEmail,
      metadata: fullMetadata,
      ...(isRecurring
        ? { subscription_data: { metadata: fullMetadata } }
        : { payment_intent_data: { metadata: fullMetadata } }),
      success_url: `${process.env.NEXT_PUBLIC_APP_URL}/purchase/success?session_id={CHECKOUT_SESSION_ID}&purchase_id=${purchaseId}`,
      cancel_url: `${process.env.NEXT_PUBLIC_APP_URL}/purchase/cancel?purchase_id=${purchaseId}`,
    });

    await updatePurchaseStripeSession(purchaseId, session.id);

    return NextResponse.json({
      url: session.url,
      sessionId: session.id,
      purchaseId,
    });
  } catch (error: any) {
    console.error('[create-checkout-session] Error:', error);
    return NextResponse.json(
      { error: error.message || 'Internal server error' },
      { status: 500 }
    );
  }
}
