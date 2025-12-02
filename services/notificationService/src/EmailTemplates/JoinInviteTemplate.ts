export function generateChatInviteEmail(
  senderName: string,
  receiverName: string
) {
  return `
    <!DOCTYPE html>
    <html lang="en">
    <head>
      <meta charset="UTF-8" />
      <meta http-equiv="X-UA-Compatible" content="IE=edge" />
      <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  
      <title>You've Been Invited</title>
    </head>
  
    <body style="margin:0;padding:0;background:linear-gradient(135deg,#e3f2fd 0%,#ffffff 100%);font-family:Arial,Helvetica,sans-serif;position:relative;">
  
      <!-- Glow Top Right -->
      <div style="
        width:420px;
        height:420px;
        position:absolute;
        top:-160px;
        right:-160px;
        background:linear-gradient(135deg,#42a5f5,#1976d2);
        filter:blur(140px);
        opacity:0.45;
        z-index:-1;
      "></div>
  
      <!-- Glow Bottom Left -->
      <div style="
        width:420px;
        height:420px;
        position:absolute;
        bottom:-160px;
        left:-160px;
        background:linear-gradient(135deg,#00acc1,#006064);
        filter:blur(140px);
        opacity:0.35;
        z-index:-1;
      "></div>
  
      <table width="100%" border="0" cellspacing="0" cellpadding="0">
        <tr>
          <td align="center" style="padding:50px 20px;">
  
            <!-- Card -->
            <table width="600" border="0" cellspacing="0" cellpadding="0"
              style="
                background:#ffffff;
                border-radius:18px;
                padding:40px;
                box-shadow:0px 6px 22px rgba(0,0,0,0.12);
              "
            >
  
              <!-- Title -->
              <tr>
                <td align="center" style="font-size:28px;font-weight:700;color:#222;padding-bottom:10px;">
                  You’ve Got an Invitation!
                </td>
              </tr>
  
              <!-- Greeting -->
              <tr>
                <td align="center" style="font-size:20px;font-weight:600;color:#222;padding-bottom:16px;">
                  Hey ${receiverName},
                </td>
              </tr>
  
              <!-- Message -->
              <tr>
                <td align="center" style="font-size:15px;line-height:24px;color:#555;padding:0 20px 30px;">
                  <strong>${senderName}</strong> has invited you to join them on our chat platform.<br><br>
                  It's a clean, simple place to talk, share, and stay connected.  
                  Jump in and start chatting with your friend instantly.
                </td>
              </tr>
  
              <!-- CTA Button -->
              <tr>
                <td align="center">
                  <a href="https://your-chat-app.com/join"
                    style="
                      background:#1976d2;
                      color:#ffffff;
                      text-decoration:none;
                      padding:14px 26px;
                      border-radius:8px;
                      font-size:16px;
                      font-weight:600;
                      display:inline-block;
                    ">
                    Join the Chat
                  </a>
                </td>
              </tr>
  
              <!-- Footer Divider -->
              <tr>
                <td align="center" style="padding-top:40px;">
                  <div style="width:60px;height:1px;background:#e0e0e0;margin:0 auto;"></div>
                </td>
              </tr>
  
              <!-- Footer -->
              <tr>
                <td align="center" style="padding-top:20px;font-size:12px;color:#777;line-height:18px;">
                  This invitation was sent by ${senderName}.  
                  If you weren’t expecting this, feel free to ignore it.
                </td>
              </tr>
  
              <tr>
                <td align="center" style="padding-top:20px;font-size:12px;color:#777;">
                  © ${new Date().getFullYear()} Chat Platform. All rights reserved.
                </td>
              </tr>
  
            </table>
  
          </td>
        </tr>
      </table>
  
    </body>
    </html>
    `;
}
