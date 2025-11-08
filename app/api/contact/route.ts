import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import { z, ZodError } from "zod";
import { Resend } from "resend";
import { appendToGoogleSheet } from "@/lib/googlesheets";

const resend = new Resend(process.env.RESEND_API_KEY);

const insertContactSchema = z.object({
  name: z.string(),
  email: z.string().email(),
  phone: z.string().optional(),
  company: z.string().optional(),
  website: z.string().optional(),
  services: z.array(z.string()).optional(),
  message: z.string().optional(),
  referral: z.string().optional(),
});

const createModernEmailTemplate = (data: z.infer<typeof insertContactSchema>) => {
  return `
    <!DOCTYPE html>
    <html lang="en">
    <head>
      <meta charset="UTF-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>New Contact Form Submission</title>
      <style>
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&display=swap');
        
        * {
          margin: 0;
          padding: 0;
          box-sizing: border-box;
        }
        
        body {
          font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
          line-height: 1.6;
          color: #1f2937;
          background-color: #f9fafb;
        }
        
        .container {
          max-width: 600px;
          margin: 0 auto;
          background-color: #ffffff;
          border-radius: 12px;
          overflow: hidden;
          box-shadow: 0 10px 25px rgba(0, 0, 0, 0.1);
        }
        
        .header {
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          color: white;
          padding: 40px 30px;
          text-align: center;
        }
        
        .header h1 {
          font-size: 24px;
          font-weight: 600;
          margin-bottom: 8px;
        }
        
        .header p {
          font-size: 16px;
          opacity: 0.9;
        }
        
        .content {
          padding: 40px 30px;
        }
        
        .info-grid {
          display: grid;
          gap: 24px;
        }
        
        .info-item {
          border-left: 4px solid #667eea;
          padding: 16px 20px;
          background-color: #f8fafc;
          border-radius: 0 8px 8px 0;
          transition: all 0.3s ease;
        }
        
        .info-item:hover {
          background-color: #f1f5f9;
          transform: translateX(2px);
        }
        
        .label {
          font-size: 12px;
          font-weight: 600;
          text-transform: uppercase;
          letter-spacing: 0.5px;
          color: #6b7280;
          margin-bottom: 4px;
        }
        
        .value {
          font-size: 16px;
          font-weight: 500;
          color: #111827;
          word-break: break-word;
        }
        
        .value.empty {
          color: #9ca3af;
          font-style: italic;
        }
        
        .message-item {
          border: 2px solid #e5e7eb;
          border-radius: 8px;
          padding: 20px;
          background-color: #ffffff;
          margin-top: 10px;
        }
        
        .message-content {
          white-space: pre-wrap;
          line-height: 1.6;
        }
        
        .services-list {
          display: flex;
          flex-wrap: wrap;
          gap: 8px;
          margin-top: 4px;
        }
        
        .service-tag {
          background-color: #667eea;
          color: white;
          padding: 4px 12px;
          border-radius: 20px;
          font-size: 14px;
          font-weight: 500;
        }
        
        .footer {
          background-color: #f8fafc;
          padding: 30px;
          text-align: center;
          border-top: 1px solid #e5e7eb;
        }
        
        .timestamp {
          font-size: 14px;
          color: #6b7280;
          margin-bottom: 16px;
        }
        
        .brand {
          font-size: 14px;
          color: #9ca3af;
        }
        
        .contact-link {
          color: #667eea;
          text-decoration: none;
          font-weight: 500;
        }
        
        .contact-link:hover {
          text-decoration: underline;
        }
        
        @media (max-width: 600px) {
          .container {
            margin: 0;
            border-radius: 0;
          }
          
          .header, .content, .footer {
            padding: 30px 20px;
          }
          
          .services-list {
            flex-direction: column;
            align-items: flex-start;
          }
        }
      </style>
    </head>
    <body>
      <div class="container">
        <div class="header">
          <h1>✨Cleershot Lead Form Submission</h1>
        </div>
        
        <div class="content">
          <div class="info-grid">
            <div class="info-item">
              <div class="label">👤 Name</div>
              <div class="value">${data.name}</div>
            </div>
            
            <div class="info-item">
              <div class="label">📧 Email</div>
              <div class="value">
                <a href="mailto:${data.email}" class="contact-link">${data.email}</a>
              </div>
            </div>
            
            ${data.phone ? `
            <div class="info-item">
              <div class="label">📞 Phone</div>
              <div class="value">
                <a href="tel:${data.phone}" class="contact-link">${data.phone}</a>
              </div>
            </div>
            ` : ''}
            
            ${data.company ? `
            <div class="info-item">
              <div class="label">🏢 Company</div>
              <div class="value">${data.company}</div>
            </div>
            ` : ''}
            
            ${data.website ? `
            <div class="info-item">
              <div class="label">🌐 Website</div>
              <div class="value">
                <a href="${data.website.startsWith('http') ? data.website : 'https://' + data.website}" 
                   class="contact-link" target="_blank">${data.website}</a>
              </div>
            </div>
            ` : ''}
            
            ${data.services && data.services.length > 0 ? `
            <div class="info-item">
              <div class="label">⚡ Services Interested In</div>
              <div class="services-list">
                ${data.services.map(service => `<span class="service-tag">${service}</span>`).join('')}
              </div>
            </div>
            ` : ''}
            
            ${data.referral ? `
            <div class="info-item">
              <div class="label">🔗 How did they find you?</div>
              <div class="value">${data.referral}</div>
            </div>
            ` : ''}
            
            ${data.message ? `
            <div class="info-item">
              <div class="label">💬 Message</div>
              <div class="message-item">
                <div class="message-content">${data.message}</div>
              </div>
            </div>
            ` : ''}
          </div>
        </div>
        
        <div class="footer">
          <div class="timestamp">
            Received on ${new Date().toLocaleDateString('en-US', { 
              weekday: 'long', 
              year: 'numeric', 
              month: 'long', 
              day: 'numeric',
              hour: '2-digit',
              minute: '2-digit'
            })}
          </div>
          <div class="brand">
            Sent from Cleershot.com/contacts.
          </div>
        </div>
      </div>
    </body>
    </html>
  `;
};

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const validatedData = insertContactSchema.parse(body);

    const submission = await db.contactSubmission.create({
      data: validatedData,
    });

    // ✅ Send email with Resend
    // await resend.emails.send({
    //   from: "Website Contact <onboarding@resend.dev>", // for testing
    //   to: process.env.RECEIVER_EMAIL as string,        // your inbox
    //   subject: `New Contact Form Submission from ${validatedData.name}`,
    //   html: `
    //     <h2>New Contact Form Submission</h2>
    //     <p><strong>Name:</strong> ${validatedData.name}</p>
    //     <p><strong>Email:</strong> ${validatedData.email}</p>
    //     <p><strong>Phone:</strong> ${validatedData.phone || "N/A"}</p>
    //     <p><strong>Company:</strong> ${validatedData.company || "N/A"}</p>
    //     <p><strong>Website:</strong> ${validatedData.website || "N/A"}</p>
    //     <p><strong>Services:</strong> ${validatedData.services?.join(", ") || "N/A"}</p>
    //     <p><strong>Referral:</strong> ${validatedData.referral || "N/A"}</p>
    //     <p><strong>Message:</strong> ${validatedData.message || "N/A"}</p>
    //   `,
    // });
    // ✅ Send modern, sleek email with Resend
    await resend.emails.send({
      from: "Cleershot Contact <onboarding@resend.dev>", // Update this when you have a custom domain
      to: process.env.RECEIVER_EMAIL as string,        // Now goes to nimit@cleershot.com
      subject: `✨ New Contact: ${validatedData.name} ${validatedData.company ? `from ${validatedData.company}` : ''}`,
      html: createModernEmailTemplate(validatedData),
    });


    //  Append to Google Sheet 
    try {
  await appendToGoogleSheet(validatedData, "Sheet1"); // ensure sheet/tab name matches
} catch (sheetError) {
  console.error("Google Sheet append error details:", sheetError);
  throw sheetError; // throw the actual error so it shows up in logs
}

    return NextResponse.json(
      {
        success: true,
        message: "Contact form submitted successfully",
        id: submission.id,
      },
      { status: 201 }
    );
  } catch (error: unknown) {
    if (error instanceof ZodError) {
      return NextResponse.json(
        {
          success: false,
          message: "Validation error",
          errors: error.issues, // ✅ safe now
        },
        { status: 400 }
      );
    }

    console.error("Unexpected error in POST /api/contact:", error);

    
    return NextResponse.json(
      {
        success: false,
        message: "Internal server error",
      },
      { status: 500 }
    );
  }
}

export async function GET() {
  try {
    const submissions = await db.contactSubmission.findMany({
      orderBy: { createdAt: "desc" },
    });
    return NextResponse.json(submissions);
  } catch (error) {
    console.error("Unexpected error in GET /api/contact:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Failed to fetch contact submissions",
      },
      { status: 500 }
    );
  }
}
