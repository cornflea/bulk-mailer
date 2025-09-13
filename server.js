const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');
const path = require('path');
const EmailSender = require('./index.js');

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static('public'));

// Serve the main page
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// API endpoint to send emails
app.post('/api/send-emails', async (req, res) => {
  try {
    const { subject, emails, htmlContent, textContent, delay } = req.body;

    // Validate input
    if (!subject || !emails || !htmlContent) {
      return res.status(400).json({
        success: false,
        error: 'Subject, emails, and content are required'
      });
    }

    // Parse email addresses (split by comma and clean up)
    const emailArray = emails
      .split(',')
      .map(email => email.trim())
      .filter(email => email.length > 0);

    if (emailArray.length === 0) {
      return res.status(400).json({
        success: false,
        error: 'At least one valid email address is required'
      });
    }

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const invalidEmails = emailArray.filter(email => !emailRegex.test(email));
    
    if (invalidEmails.length > 0) {
      return res.status(400).json({
        success: false,
        error: `Invalid email addresses: ${invalidEmails.join(', ')}`
      });
    }

    // Create email sender instance
    const emailSender = new EmailSender();

    // Verify connection first
    const isConnected = await emailSender.verifyConnection();
    if (!isConnected) {
      return res.status(500).json({
        success: false,
        error: 'Cannot establish connection to email server. Please check your credentials.'
      });
    }

    // Send emails
    const results = await emailSender.sendBulkEmails(
      emailArray,
      subject,
      htmlContent,
      textContent || '',
      parseInt(delay) || 2000
    );

    // Return results
    const successful = results.filter(r => r.success).length;
    const failed = results.filter(r => !r.success).length;

    res.json({
      success: true,
      summary: {
        total: results.length,
        successful,
        failed
      },
      results: results
    });

  } catch (error) {
    console.error('❌ Email sending error:', error);
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
});

// API endpoint to test email connection
app.post('/api/test-connection', async (req, res) => {
  try {
    const emailSender = new EmailSender();
    const isConnected = await emailSender.verifyConnection();
    
    res.json({
      success: isConnected,
      message: isConnected ? 'Connection successful' : 'Connection failed'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
});

// Start server
app.listen(PORT, () => {
  console.log(`🌐 Email sender web interface running at http://localhost:${PORT}`);
  console.log(`📧 Make sure to configure your .env file with email credentials`);
});
