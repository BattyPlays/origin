import nodemailer from "nodemailer";

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.GMAIL_USER,
    pass: process.env.GMAIL_APP_PASSWORD,
  },
});

export async function sendGiveawayEntry({
  giveawayTitle,
  username,
}: {
  giveawayTitle: string;
  username: string;
}) {
  await transporter.sendMail({
    from: process.env.GMAIL_USER,
    to: "dillymarshall12@gmail.com",
    subject: `New Giveaway Entry: ${giveawayTitle}`,
    html: `
      <h2>New Giveaway Entry</h2>
      <p><strong>Giveaway:</strong> ${giveawayTitle}</p>
      <p><strong>Username:</strong> ${username}</p>
      <p><em>Submitted at ${new Date().toUTCString()}</em></p>
    `,
  });
}
