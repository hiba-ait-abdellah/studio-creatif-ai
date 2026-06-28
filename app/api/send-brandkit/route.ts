import { NextRequest, NextResponse } from "next/server";
import nodemailer from "nodemailer";
import { generateBrandPDF } from "@/lib/pdfGenerator";
import fs from "fs";
import path from "path";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { email, brandName, brandData } = body;

    if (!email || !brandName || !brandData) {
      return NextResponse.json(
        { error: "Missing email, brandName, or brandData" },
        { status: 400 }
      );
    }

    console.log(`Sending brand kit for ${brandName} to ${email}`);

    // ❌ These would corrupt the password
    // const pass = `"${process.env.EMAIL_PASS}"` // adds quotes
    // const pass = process.env.EMAIL_PASS + "\n"  // adds newline
    console.log("this is pass u look",process.env.EMAIL_PASS);
    

    // Option A: Preferred generation of the PDF
    let pdfBuffer: Buffer;

    try {
      const blob = await generateBrandPDF(brandData);
      const arrayBuffer = await blob.arrayBuffer();
      pdfBuffer = Buffer.from(arrayBuffer);
      console.log("PDF generated successfully via generateBrandPDF");
    } catch (pdfError) {
      console.error("Failed to generate brand PDF with Option A, attempting fallback Option B:", pdfError);
      
      // Option B fallback: check for /public/sample.pdf
      const samplePdfPath = path.join(process.cwd(), "public", "sample.pdf");
      if (fs.existsSync(samplePdfPath)) {
        pdfBuffer = fs.readFileSync(samplePdfPath);
        console.log("Fallback to Option B (sample.pdf) successful");
      } else {
        // Dynamic lightweight fallback in case sample.pdf doesn't exist
        console.warn("Option B sample.pdf not found. Generating a basic fallback PDF.");
        const { jsPDF } = await import("jspdf");
        const doc = new jsPDF();
        doc.setFont("helvetica", "bold");
        doc.setFontSize(24);
        doc.text(`Brand Kit: ${brandName}`, 20, 30);
        doc.setFont("helvetica", "normal");
        doc.setFontSize(12);
        doc.text("Thank you for choosing OrangeDigitalCenter.", 20, 50);
        doc.text(`Brand Name: ${brandName}`, 20, 65);
        doc.text(`Tone: ${brandData.brandDNA?.tone || "Standard"}`, 20, 75);
        doc.text("We encountered an issue during full PDF generation, so this basic copy has been sent.", 20, 95);
        
        const arrayBuf = doc.output("arraybuffer");
        pdfBuffer = Buffer.from(arrayBuf);
      }
    }

    // Configure SMTP transport using Gmail settings (Gmail App Passwords are 16 letters separated by spaces)
    const rawUser = process.env.EMAIL_USER || "";
    const rawPass = process.env.EMAIL_PASS || "";

    if (!rawUser || !rawPass) {
      console.error("Missing EMAIL_USER or EMAIL_PASS in environment variables.");
      return NextResponse.json(
        { error: "SMTP configuration missing in environment" },
        { status: 500 }
      );
    }

    // Defensively trim and remove quotes from environment variables
    let emailUser = rawUser.trim();
    if ((emailUser.startsWith('"') && emailUser.endsWith('"')) || (emailUser.startsWith("'") && emailUser.endsWith("'"))) {
      emailUser = emailUser.slice(1, -1);
    }

    let emailPass = rawPass.trim();
    if ((emailPass.startsWith('"') && emailPass.endsWith('"')) || (emailPass.startsWith("'") && emailPass.endsWith("'"))) {
      emailPass = emailPass.slice(1, -1);
    }

    // Strip spaces from Google App Password (which is visual formatting only)
    const cleanPass = emailPass.replace(/\s+/g, "");

    console.log("SMTP Debug Credentials Check:", {
      configuredUser: emailUser,
      rawUserLength: rawUser.length,
      cleanUserLength: emailUser.length,
      rawPassLength: rawPass.length,
      cleanPassLength: cleanPass.length,
      cleanPassFirstChar: cleanPass[0] || "",
      cleanPassLastChar: cleanPass[cleanPass.length - 1] || "",
    });

    // Domain requirement:
    // Assume domain configured with SPF, DKIM, DMARC.
    // If not, fallback to EMAIL_USER env variable as sender, but still display OrangeDigitalCenter
    // let fromAddress = "OrangeDigitalCenter <no-reply@orangedigitalcenter.com>";
    // if (emailUser !== "no-reply@orangedigitalcenter.com") {
    //   fromAddress = `OrangeDigitalCenter <${emailUser}>`;
    // }



    const fromAddress = `OrangeDigitalCenter <${emailUser}>`;
const replyTo = "no-reply@orangedigitalcenter.com";

    const transporter = nodemailer.createTransport({
      host: "smtp.gmail.com",
      port: 465,
      secure: true,
      auth: {
        user: emailUser,
        pass: cleanPass,
      },
    });

    // Simple clean HTML Email Body matching premium design
    const htmlContent = `
      <!DOCTYPE html>
      <html>
      <head>
        <meta charset="utf-8">
        <title>Votre kit de marque est prêt – ${brandName}</title>
        <style>
          body {
            font-family: 'Helvetica Neue', Helvetica, Arial, sans-serif;
            background-color: #0A0907;
            color: #F5EDD6;
            margin: 0;
            padding: 0;
          }
          .container {
            max-width: 600px;
            margin: 0 auto;
            padding: 40px 20px;
          }
          .card {
            background-color: #141210;
            border: 1px solid #2e2e2e;
            border-radius: 16px;
            padding: 32px;
            text-align: center;
          }
          .header {
            margin-bottom: 24px;
          }
          .logo {
            color: #F97316;
            font-size: 24px;
            font-weight: bold;
            letter-spacing: 1px;
          }
          h1 {
            font-size: 26px;
            font-weight: 300;
            color: #ffffff;
            margin-top: 16px;
            margin-bottom: 8px;
          }
          .brand-name {
            color: #F97316;
            font-weight: bold;
          }
          p {
            color: #A3A3A3;
            font-size: 16px;
            line-height: 1.6;
            margin-bottom: 24px;
          }
          .details {
            background-color: #1A1816;
            border-radius: 8px;
            padding: 20px;
            margin-bottom: 24px;
            text-align: left;
          }
          .details-title {
            font-size: 12px;
            text-transform: uppercase;
            letter-spacing: 1.5px;
            color: #737373;
            margin-bottom: 8px;
          }
          .details-content {
            font-size: 18px;
            color: #ffffff;
            font-style: italic;
          }
          .footer {
            font-size: 12px;
            color: #737373;
            margin-top: 32px;
            border-top: 1px solid #2e2e2e;
            padding-top: 16px;
          }
        </style>
      </head>
      <body>
        <div class="container">
          <div class="card">
            <div class="header">
              <div class="logo">OrangeDigitalCenter</div>
              <h1>Votre kit de marque est prêt!</h1>
            </div>
            <p>Hello,</p>
            <p>Your brand kit for <span class="brand-name">${brandName}</span> has been generated successfully and is attached as a PDF.</p>
            
            <div class="details">
              <div class="details-title">Brand Name</div>
              <div class="details-content">${brandName}</div>
            </div>

            <p>Thank you for using our AI Brand Generator to build your visual identity.</p>
            
            <div class="footer">
              Best regards,<br>
              <strong>OrangeDigitalCenter</strong>
            </div>
          </div>
        </div>
      </body>
      </html>
    `;

    // const mailOptions = {
    //   from: fromAddress,
    //   to: email,
    //   subject: `Your Brand Kit is Ready – ${brandName}`,
    //   html: htmlContent,
    //   attachments: [
    //     {
    //       filename: `brandkit-${brandName}.pdf`,
    //       content: pdfBuffer,
    //       contentType: "application/pdf",
    //     },
    //   ],
    // };


    const mailOptions = {
  from: fromAddress,
  replyTo: replyTo,
  to: email,
  subject: `Votre kit de marque est prêt – ${brandName}`,
  html: htmlContent,
  attachments: [
    {
      filename: `brandkit-${brandName}.pdf`,
      content: pdfBuffer,
      contentType: "application/pdf",
    },
  ],
};

    const info = await transporter.sendMail(mailOptions);
    console.log("Email sent successfully:", info.messageId);

    return NextResponse.json({ success: true, messageId: info.messageId });
  } catch (error: any) {
    console.error("Failed to send brand kit email:", error);
    return NextResponse.json(
      { error: "Internal Server Error", details: error.message },
      { status: 500 }
    );
  }
}
