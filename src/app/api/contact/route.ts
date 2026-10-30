import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const body = await request.json();

    const {
      fullName,
      businessEmail,
      companyName,
      websiteUrl,
      businessType,
      servicesOfInterest,
      advertisingChannels,
      monthlyBudget,
      currentQualification,
      message,
    } = body;

    // Validate required fields
    if (!fullName || !businessEmail || !companyName || !message) {
      return NextResponse.json(
        { error: "Required fields are missing: fullName, businessEmail, companyName, message." },
        { status: 400 }
      );
    }

    const resendApiKey = process.env.RESEND_API_KEY;
    const notificationEmail =
      process.env.CONTACT_NOTIFICATION_EMAIL || "inquiries@rangeconsulting.com";

    // Strictly adhere to prompt requirement:
    // If external service credentials have not been configured, clearly communicate that the
    // form is not yet accepting live submissions. Do not simulate a fake success message!
    if (!resendApiKey) {
      return NextResponse.json(
        {
          configured: false,
          status: "pending_configuration",
          message:
            "The contact form is not currently configured for live submissions.",
          details:
            "In accordance with Range's brand transparency standards, live email delivery requires configuring the RESEND_API_KEY and CONTACT_NOTIFICATION_EMAIL environment variables. Inquiries are not fabricated or falsely confirmed.",
          receivedSummary: {
            fullName,
            companyName,
            businessEmail,
            servicesCount: Array.isArray(servicesOfInterest) ? servicesOfInterest.length : 0,
          },
        },
        { status: 503 }
      );
    }

    // If Resend API key is provided, execute delivery
    const resendResponse = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${resendApiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: process.env.CONTACT_FROM_EMAIL || "RANGE Inquiries <notifications@rangeconsulting.com>",
        to: [notificationEmail],
        subject: `[New Inquiry] ${companyName} — Range Growth Consultation`,
        html: `
          <h2>New Range Commercial Inquiry</h2>
          <p><strong>Name:</strong> ${fullName}</p>
          <p><strong>Email:</strong> ${businessEmail}</p>
          <p><strong>Company:</strong> ${companyName}</p>
          <p><strong>Website:</strong> ${websiteUrl}</p>
          <p><strong>Business Model:</strong> ${businessType}</p>
          <p><strong>Monthly Media Budget:</strong> ${monthlyBudget || "Not specified"}</p>
          <p><strong>Services of Interest:</strong> ${
            Array.isArray(servicesOfInterest) ? servicesOfInterest.join(", ") : "None specified"
          }</p>
          <p><strong>Advertising Channels:</strong> ${
            Array.isArray(advertisingChannels) ? advertisingChannels.join(", ") : "None specified"
          }</p>
          <p><strong>Current Lead Qualification:</strong></p>
          <p>${currentQualification || "None provided"}</p>
          <p><strong>Primary Challenge & Message:</strong></p>
          <p>${message}</p>
        `,
      }),
    });

    if (!resendResponse.ok) {
      const errorData = await resendResponse.json();
      return NextResponse.json(
        { error: "Failed to dispatch email notification.", details: errorData },
        { status: 502 }
      );
    }

    return NextResponse.json({
      configured: true,
      success: true,
      message: "Inquiry dispatched successfully.",
    });
  } catch (error) {
    return NextResponse.json(
      { error: "Internal server processing error.", details: (error as Error).message },
      { status: 500 }
    );
  }
}
