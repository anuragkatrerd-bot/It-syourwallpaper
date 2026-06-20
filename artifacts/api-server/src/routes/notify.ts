import { Router, type Request, type Response } from "express";

const router = Router();

router.post("/notify-order", async (req: Request, res: Response) => {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    console.warn("⚠️ RESEND_API_KEY environment variable is not defined. Email notification skipped.");
    return res.status(200).json({ success: false, message: "Resend API key not configured" });
  }

  const {
    id,
    fullName,
    email,
    whatsapp,
    deviceType,
    orientation,
    mind,
    feel,
    remind,
    colors,
    avoid,
    pricePlan,
    amount,
    upiSenderInfo,
    referenceImageUrls,
    personalPhotoUrl,
    paymentScreenshotUrl,
    category
  } = req.body;

  try {
    const isWallpaper = !category || category === "wallpaper";
    const headerTitle = isWallpaper 
      ? "🎨 New Wallpaper Order!" 
      : category === "sticker" 
        ? "🏷️ New Sticker Order!" 
        : "✉️ New Online Card Order!";

    const mailSubject = isWallpaper
      ? `New Wallpaper Order: ${fullName} (${pricePlan})`
      : `New ${category === "sticker" ? "Sticker" : "Online Card"} Order: ${fullName} (₹${amount})`;

    const htmlContent = `
      <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; border: 1px solid #eee; border-radius: 12px; background-color: #fcfcfc;">
        <h2 style="color: #1e3a8a; border-bottom: 2px solid #3b82f6; padding-bottom: 10px; font-size: 22px;">${headerTitle}</h2>
        <p style="font-size: 16px; color: #333;">You have received a new custom design request on <strong>Its Your Wallpaper</strong>.</p>
        
        <table style="width: 100%; border-collapse: collapse; margin-top: 20px;">
          <tr style="background-color: #f3f4f6;">
            <th style="padding: 10px; border: 1px solid #ddd; text-align: left; font-size: 14px;">Field</th>
            <th style="padding: 10px; border: 1px solid #ddd; text-align: left; font-size: 14px;">Details</th>
          </tr>
          <tr>
            <td style="padding: 10px; border: 1px solid #ddd; font-weight: bold; font-size: 14px;">Order ID</td>
            <td style="padding: 10px; border: 1px solid #ddd; font-size: 14px;">${id}</td>
          </tr>
          <tr>
            <td style="padding: 10px; border: 1px solid #ddd; font-weight: bold; font-size: 14px;">Name</td>
            <td style="padding: 10px; border: 1px solid #ddd; font-size: 14px;"><strong>${fullName}</strong></td>
          </tr>
          <tr>
            <td style="padding: 10px; border: 1px solid #ddd; font-weight: bold; font-size: 14px;">Email</td>
            <td style="padding: 10px; border: 1px solid #ddd; font-size: 14px;"><a href="mailto:${email}">${email}</a></td>
          </tr>
          <tr>
            <td style="padding: 10px; border: 1px solid #ddd; font-weight: bold; font-size: 14px;">WhatsApp</td>
            <td style="padding: 10px; border: 1px solid #ddd; font-size: 14px;"><a href="https://wa.me/${whatsapp.replace(/[^0-9]/g, '')}">${whatsapp}</a></td>
          </tr>
          <tr>
            <td style="padding: 10px; border: 1px solid #ddd; font-weight: bold; font-size: 14px;">Product Category</td>
            <td style="padding: 10px; border: 1px solid #ddd; font-size: 14px; font-weight: bold; color: #1d4ed8;">${category ? category.toUpperCase() : "WALLPAPER"}</td>
          </tr>
          <tr>
            <td style="padding: 10px; border: 1px solid #ddd; font-weight: bold; font-size: 14px;">Price Plan</td>
            <td style="padding: 10px; border: 1px solid #ddd; font-size: 14px; color: #b45309; font-weight: bold;">${pricePlan}</td>
          </tr>
          <tr>
            <td style="padding: 10px; border: 1px solid #ddd; font-weight: bold; font-size: 14px;">Paid Amount</td>
            <td style="padding: 10px; border: 1px solid #ddd; font-size: 14px; font-weight: bold;">₹${amount}</td>
          </tr>
          <tr>
            <td style="padding: 10px; border: 1px solid #ddd; font-weight: bold; font-size: 14px;">UPI Info / Number</td>
            <td style="padding: 10px; border: 1px solid #ddd; font-size: 14px;">${upiSenderInfo || 'N/A'}</td>
          </tr>
          ${isWallpaper ? `
          <tr>
            <td style="padding: 10px; border: 1px solid #ddd; font-weight: bold; font-size: 14px;">Device(s)</td>
            <td style="padding: 10px; border: 1px solid #ddd; font-size: 14px;">${deviceType || 'N/A'}</td>
          </tr>
          <tr>
            <td style="padding: 10px; border: 1px solid #ddd; font-weight: bold; font-size: 14px;">Orientation(s)</td>
            <td style="padding: 10px; border: 1px solid #ddd; font-size: 14px;">${orientation || 'N/A'}</td>
          </tr>
          ` : ''}
        </table>

        <h3 style="color: #1e3a8a; margin-top: 25px; font-size: 16px; border-bottom: 1px solid #eee; padding-bottom: 5px;">🧠 Creative Requirements</h3>
        <p style="font-size: 14px; color: #444; line-height: 1.5;">
          <strong>Requirements / Notes:</strong><br/>
          ${mind || 'N/A'}<br/><br/>
          ${isWallpaper ? `<strong>How it should feel:</strong><br/>${feel || 'N/A'}<br/><br/>` : ''}
          ${isWallpaper ? `<strong>Remind them of:</strong> ${remind || 'N/A'}<br/>` : ''}
          <strong>Color preferences:</strong> ${colors || 'N/A'}<br/>
          <strong>Things to avoid:</strong> ${avoid || 'N/A'}
        </p>

        <h3 style="color: #1e3a8a; margin-top: 25px; font-size: 16px; border-bottom: 1px solid #eee; padding-bottom: 5px;">🖼️ Uploaded Assets</h3>
        <ul style="font-size: 14px; padding-left: 20px; line-height: 1.6;">
          ${personalPhotoUrl ? `<li><strong>Personal Photo:</strong> <a href="${personalPhotoUrl}" target="_blank">View Photo</a></li>` : ''}
          ${paymentScreenshotUrl ? `<li><strong>Payment Screenshot:</strong> <a href="${paymentScreenshotUrl}" target="_blank">View Screenshot</a></li>` : ''}
          ${referenceImageUrls && referenceImageUrls.length > 0 
            ? `<li><strong>Reference Images (${referenceImageUrls.length}):</strong><br/>
                ${referenceImageUrls.map((url: string, index: number) => `<a href="${url}" target="_blank">Image ${index + 1}</a>`).join(', ')}
               </li>`
            : '<li>No reference images uploaded</li>'}
        </ul>
      </div>
    `;

    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${apiKey}`
      },
      body: JSON.stringify({
        from: "onboarding@resend.dev",
        to: "anuragkatrerd@gmail.com",
        subject: mailSubject,
        html: htmlContent
      })
    });

    const data: any = await response.json();
    if (!response.ok) {
      console.error("Resend API returned error:", data);
      return res.status(response.status).json({ success: false, error: data });
    }

    return res.status(200).json({ success: true, data });
  } catch (error: any) {
    console.error("Error sending notification email:", error);
    return res.status(500).json({ success: false, error: error.message || "Failed to send email" });
  }
});

export default router;
