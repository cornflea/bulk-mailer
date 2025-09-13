# Email Script - Bulk Email Sender with Web Interface

A Node.js application that sends emails to multiple recipients with both command-line and web interface options.

## Features

- ✅ **Web Interface** - User-friendly form to compose and send emails
- ✅ **Command Line Interface** - Script-based email sending
- ✅ Send emails to multiple recipients
- ✅ HTML and plain text content support
- ✅ Configurable delay between emails to avoid rate limiting
- ✅ Real-time progress tracking and detailed logging
- ✅ Connection verification before sending
- ✅ Summary report after bulk sending
- ✅ Support for various email providers (Zoho Mail, Gmail, Outlook, Yahoo, etc.)
- ✅ Email validation and error handling

## Setup

### 1. Install Dependencies

```bash
npm install
```

### 2. Configure Email Credentials

1. Copy the example environment file:
   ```bash
   cp .env.example .env
   ```

2. Edit `.env` file with your email credentials:
   ```env
   EMAIL_USER=your-email@gmail.com
   EMAIL_PASS=your-app-password
   ```

### 3. Email Provider Setup

#### Zoho Mail (Current Configuration)
1. Use your full Zoho email address (e.g., `user@yourdomain.com`)
2. Use your regular Zoho Mail password
3. Ensure IMAP/POP access is enabled in Zoho Mail settings:
   - Log into Zoho Mail
   - Go to Settings → Mail Accounts → IMAP Access
   - Enable IMAP access if not already enabled
4. If you have 2-Factor Authentication enabled, you may need to generate an app password

#### Gmail
1. Enable 2-Factor Authentication on your Google account
2. Generate an App Password:
   - Go to Google Account Settings
   - Security → 2-Step Verification → App passwords
   - Generate a new app password
   - Use this app password in the `.env` file (not your regular password)

#### Outlook/Hotmail
- Use your regular email and password
- If 2FA is enabled, generate an app password

#### Yahoo
- Yahoo requires app passwords for third-party applications
- Generate an app password from Yahoo Account Security settings

## Usage

### Web Interface (Recommended)

1. **Start the web server**:
   ```bash
   npm run server
   ```

2. **Open your browser** and go to:
   ```
   http://localhost:3000
   ```

3. **Fill out the form**:
   - Enter your email subject
   - Add comma-separated email addresses
   - Write your email content (HTML supported)
   - Optionally add plain text version
   - Set delay between emails (default: 2000ms)

4. **Test connection** first, then **Send emails**

### Command Line Interface

1. Edit the `emailAddresses` array in `index.js`:
   ```javascript
   const emailAddresses = [
     'recipient1@example.com',
     'recipient2@example.com',
     'recipient3@example.com'
   ];
   ```

2. Customize the email content:
   ```javascript
   const subject = 'Your Email Subject';
   const htmlContent = '<h1>Your HTML content</h1>';
   const textContent = 'Your plain text content';
   ```

3. Run the script:
   ```bash
   npm start
   ```

### Development Mode

For development with auto-restart:
```bash
npm run dev
```

### Advanced Usage

You can also use the EmailSender class programmatically:

```javascript
const EmailSender = require('./index.js');

async function sendCustomEmails() {
  const emailSender = new EmailSender();
  
  // Verify connection
  await emailSender.verifyConnection();
  
  // Send to multiple recipients
  const results = await emailSender.sendBulkEmails(
    ['email1@example.com', 'email2@example.com'],
    'Subject',
    '<h1>HTML Content</h1>',
    'Text Content',
    1000 // 1 second delay between emails
  );
  
  console.log(results);
}
```

### Configuration Options

- **Delay between emails**: Modify the `delayMs` parameter to control the time between each email (default: 2000ms)
- **Email service**: Change the `service` in the transporter configuration for different providers
- **Custom SMTP**: Replace the service with custom SMTP settings if needed

## Email Content Customization

The script supports both HTML and plain text content:

```javascript
const htmlContent = `
  <h2>Welcome!</h2>
  <p>This is an <strong>HTML</strong> email with formatting.</p>
  <ul>
    <li>Bullet point 1</li>
    <li>Bullet point 2</li>
  </ul>
`;

const textContent = `
  Welcome!
  This is a plain text email without formatting.
  - Bullet point 1
  - Bullet point 2
`;
```

## Error Handling

The script includes comprehensive error handling:
- Connection verification before sending
- Individual email failure tracking
- Detailed error messages
- Summary report with success/failure counts

## Rate Limiting

To avoid being flagged as spam or hitting rate limits:
- Default 2-second delay between emails
- Adjustable delay parameter
- Connection verification
- Proper error handling

## Security Notes

- Never commit your `.env` file to version control
- Use app passwords instead of regular passwords when possible
- Keep your email credentials secure
- Consider using environment variables in production

## Troubleshooting

### Common Issues

1. **Authentication Error**
   - Ensure you're using an app password for Gmail/Yahoo
   - Check that 2FA is enabled if required
   - Verify email and password are correct

2. **Connection Timeout**
   - Check your internet connection
   - Verify the email service configuration
   - Some networks may block SMTP ports

3. **Rate Limiting**
   - Increase the delay between emails
   - Reduce the number of emails per batch
   - Check your email provider's sending limits

### Support

For issues with specific email providers:
- Gmail: Check Google's app password documentation
- Outlook: Verify account security settings
- Yahoo: Ensure app passwords are enabled

## License

ISC
