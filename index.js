const nodemailer = require('nodemailer');
require('dotenv').config();

class EmailSender {
  constructor() {
    // Create transporter using environment variables
    this.transporter = nodemailer.createTransport({
      host: 'smtp.zoho.in',
      port: 587,
      secure: false, // true for 465, false for other ports
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS // Use your Zoho Mail password
      }
    });
  }

  // Send email to a single recipient
  async sendSingleEmail(to, subject, htmlContent, textContent = '') {
    try {
      const mailOptions = {
        from: `${process.env.EMAIL_USER} Sales Team - Cornflea`,
        to: to,
        subject: subject,
        text: textContent,
        html: htmlContent
      };

      const info = await this.transporter.sendMail(mailOptions);
      console.log(`✅ Email sent successfully to ${to}: ${info.messageId}`);
      return { success: true, messageId: info.messageId, recipient: to };
    } catch (error) {
      console.error(`❌ Failed to send email to ${to}:`, error.message);
      return { success: false, error: error.message, recipient: to };
    }
  }

  // Send emails to multiple recipients with delay between sends
  async sendBulkEmails(emailArray, subject, htmlContent, textContent = '', delayMs = 1000) {
    console.log(`📧 Starting to send emails to ${emailArray.length} recipients...`);
    
    const results = [];
    
    for (let i = 0; i < emailArray.length; i++) {
      const email = emailArray[i];
      console.log(`📤 Sending email ${i + 1}/${emailArray.length} to: ${email}`);
      
      const result = await this.sendSingleEmail(email, subject, htmlContent, textContent);
      results.push(result);
      
      // Add delay between emails to avoid rate limiting
      if (i < emailArray.length - 1 && delayMs > 0) {
        console.log(`⏳ Waiting ${delayMs}ms before next email...`);
        await new Promise(resolve => setTimeout(resolve, delayMs));
      }
    }
    
    // Summary
    const successful = results.filter(r => r.success).length;
    const failed = results.filter(r => !r.success).length;
    
    console.log('\n📊 Email Sending Summary:');
    console.log(`✅ Successful: ${successful}`);
    console.log(`❌ Failed: ${failed}`);
    console.log(`📈 Total: ${results.length}`);
    
    if (failed > 0) {
      console.log('\n❌ Failed recipients:');
      results.filter(r => !r.success).forEach(r => {
        console.log(`  - ${r.recipient}: ${r.error}`);
      });
    }
    
    return results;
  }

  // Verify transporter configuration
  async verifyConnection() {
    try {
      await this.transporter.verify();
      console.log('✅ Email server connection verified successfully');
      return true;
    } catch (error) {
      console.error('❌ Email server connection failed:', error.message);
      return false;
    }
  }
}

// Example usage
async function main() {
  // Array of email addresses
  const emailAddresses = [
    'abhishek88666kumar@gmail.com',    
    // Add more email addresses as needed
  ];

  // Email content
  const subject = 'Test Email from Bulk Sender';
  const htmlContent = `
    <h2>Hello!</h2>
    <p>This is a test email sent from our bulk email script.</p>
    <p>If you received this, the script is working correctly!</p>
    <br>
    <p>Best regards,<br>Your Email Script</p>
  `;
  const textContent = 'Hello! This is a test email sent from our bulk email script. If you received this, the script is working correctly!';

  // Create email sender instance
  const emailSender = new EmailSender();

  // Verify connection first
  const isConnected = await emailSender.verifyConnection();
  if (!isConnected) {
    console.error('Cannot establish connection to email server. Please check your credentials.');
    process.exit(1);
  }

  // Send emails with 2-second delay between each email
  await emailSender.sendBulkEmails(
    emailAddresses,
    subject,
    htmlContent,
    textContent,
    2000 // 2 seconds delay
  );
}

// Run the script
if (require.main === module) {
  main().catch(error => {
    console.error('❌ Script failed:', error);
    process.exit(1);
  });
}

module.exports = EmailSender;
