import { NextRequest, NextResponse } from 'next/server'
import nodemailer from 'nodemailer'

// Rate limiting: Track requests per IP
const requestCounts = new Map()
const RATE_LIMIT = 5 // Max 5 emails per hour per IP
const RATE_WINDOW = 60 * 60 * 1000 // 1 hour in milliseconds

// Input validation function
function validateInput(name: string, email: string, message: string) {
  const errors = []
  
  // Name validation
  if (!name || name.trim().length < 2) {
    errors.push('Name must be at least 2 characters long')
  }
  if (name.trim().length > 100) {
    errors.push('Name must be less than 100 characters')
  }
  
  // Email validation
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  if (!email || !emailRegex.test(email)) {
    errors.push('Please provide a valid email address')
  }
  
  // Message validation
  if (!message || message.trim().length < 10) {
    errors.push('Message must be at least 10 characters long')
  }
  if (message.trim().length > 2000) {
    errors.push('Message must be less than 2000 characters')
  }
  
  return errors
}

// Rate limiting function
function checkRateLimit(ip: string): boolean {
  const now = Date.now()
  const requests = requestCounts.get(ip) || []
  
  // Remove requests older than 1 hour
  const recentRequests = requests.filter((time: number) => now - time < RATE_WINDOW)
  
  if (recentRequests.length >= RATE_LIMIT) {
    return false // Rate limit exceeded
  }
  
  // Add current request
  recentRequests.push(now)
  requestCounts.set(ip, recentRequests)
  
  return true // Request allowed
}

// Create email HTML template
function createEmailHTML(name: string, email: string, message: string) {
  const currentDate = new Date().toLocaleString('en-IN', {
    timeZone: 'Asia/Kolkata',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  })
  
  return `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="utf-8">
      <title>New Contact - VM Polymers</title>
      <style>
        body { 
          font-family: Arial, sans-serif; 
          line-height: 1.6; 
          color: #333;
          max-width: 600px;
          margin: 0 auto;
          padding: 20px;
        }
        .header { 
          background: linear-gradient(135deg, #1e40af, #3b82f6);
          color: white; 
          padding: 30px; 
          text-align: center; 
          border-radius: 10px 10px 0 0;
        }
        .content { 
          background: #f8fafc; 
          padding: 30px; 
          border-radius: 0 0 10px 10px;
          border: 1px solid #e2e8f0;
        }
        .field { 
          margin: 20px 0; 
          padding: 15px;
          background: white;
          border-radius: 8px;
          border-left: 4px solid #3b82f6;
        }
        .label { 
          font-weight: bold; 
          color: #1e40af;
          display: inline-block;
          width: 80px;
        }
        .value { 
          color: #374151;
        }
        .message-box {
          background: white;
          padding: 20px;
          border-radius: 8px;
          border: 1px solid #e2e8f0;
          margin: 20px 0;
        }
        .footer { 
          text-align: center; 
          margin-top: 30px; 
          padding: 20px;
          color: #64748b;
          font-size: 14px;
          border-top: 1px solid #e2e8f0;
        }
        .company-name {
          font-size: 24px;
          font-weight: bold;
          margin-bottom: 10px;
        }
        .divider {
          height: 2px;
          background: linear-gradient(90deg, #3b82f6, #1e40af);
          margin: 20px 0;
          border-radius: 1px;
        }
      </style>
    </head>
    <body>
      <div class="header">
        <div class="company-name">🏭 VM POLYMERS</div>
        <div>New Contact Form Submission</div>
      </div>
      
      <div class="content">
        <p>You have received a new contact inquiry from your VM Polymers website:</p>
        
        <div class="field">
          <span class="label">👤 Name:</span>
          <span class="value">${name}</span>
        </div>
        
        <div class="field">
          <span class="label">📧 Email:</span>
          <span class="value">${email}</span>
        </div>
        
        <div class="field">
          <span class="label">🕒 Date:</span>
          <span class="value">${currentDate}</span>
        </div>
        
        <div class="divider"></div>
        
        <div class="label" style="display: block; margin-bottom: 10px;">💬 Message:</div>
        <div class="message-box">
          ${message.replace(/\n/g, '<br>')}
        </div>
      </div>
      
      <div class="footer">
        <p>This email was sent from your VM Polymers website contact form.</p>
        <p>Please respond directly to the customer at: <strong>${email}</strong></p>
      </div>
    </body>
    </html>
  `
}

// GET handler for testing
export async function GET() {
  return NextResponse.json({
    success: true,
    message: 'Contact API is working!',
    timestamp: new Date().toISOString(),
    config: {
      emailUser: process.env.EMAIL_USER || 'Not configured',
      emailHost: process.env.EMAIL_HOST || 'smtp.gmail.com',
      emailPort: process.env.EMAIL_PORT || '587',
      hasPassword: !!process.env.EMAIL_PASS
    }
  })
}

// Main POST handler
export async function POST(request: NextRequest) {
  try {
    // Get client IP for rate limiting
    const ip = request.headers.get('x-forwarded-for') || 
               request.headers.get('x-real-ip') || 
               'unknown'
    
    // Check rate limit
    if (!checkRateLimit(ip)) {
      return NextResponse.json(
        { 
          success: false, 
          error: 'Too many requests. Please try again later.',
          details: 'Rate limit: Maximum 5 emails per hour'
        },
        { status: 429 }
      )
    }
    
    // Parse request body
    const { name, email, message } = await request.json()
    
    // Validate input
    const validationErrors = validateInput(name, email, message)
    if (validationErrors.length > 0) {
      return NextResponse.json(
        { 
          success: false, 
          error: 'Validation failed', 
          details: validationErrors 
        },
        { status: 400 }
      )
    }
    
    // Check environment variables
    if (!process.env.EMAIL_USER || !process.env.EMAIL_PASS) {
      console.error('Missing email configuration in environment variables')
      console.log('EMAIL_USER:', process.env.EMAIL_USER ? 'Set' : 'Not set')
      console.log('EMAIL_PASS:', process.env.EMAIL_PASS ? 'Set (length: ' + process.env.EMAIL_PASS.length + ')' : 'Not set')
      
      return NextResponse.json(
        { 
          success: false, 
          error: 'Email service not configured. Please set up Gmail App Password.',
          details: [
            'EMAIL_USER: ' + (process.env.EMAIL_USER ? 'Configured' : 'Missing'),
            'EMAIL_PASS: ' + (process.env.EMAIL_PASS ? 'Configured' : 'Missing'),
            'Please check your .env.local file'
          ]
        },
        { status: 500 }
      )
    }

    // Debug logging (remove password for security)
    console.log('Email config check:')
    console.log('- EMAIL_USER:', process.env.EMAIL_USER)
    console.log('- EMAIL_PASS length:', process.env.EMAIL_PASS?.length)
    console.log('- EMAIL_HOST:', process.env.EMAIL_HOST || 'smtp.gmail.com')
    
    // Create transporter with more specific Gmail settings
    const transporter = nodemailer.createTransport({
      service: 'gmail', // Use Gmail service directly
      host: 'smtp.gmail.com',
      port: 587,
      secure: false,
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS.replace(/\s/g, '') // Remove any spaces from app password
      },
      tls: {
        rejectUnauthorized: false
      },
      debug: true, // Enable debug logging
      logger: true
    })
    
    console.log('Attempting to verify transporter...')
    
    // Verify transporter configuration
    try {
      await transporter.verify()
      console.log('✅ Transporter verification successful')
    } catch (verifyError) {
      console.error('❌ Transporter verification failed:', verifyError)
      
      return NextResponse.json(
        { 
          success: false, 
          error: 'Gmail authentication failed',
          details: [
            'Please check your Gmail App Password setup:',
            '1. Go to myaccount.google.com',
            '2. Security → 2-Step Verification (must be enabled)',
            '3. App passwords → Generate new password for Mail',
            '4. Use the 16-character password (no spaces) in .env.local',
            '',
            'Current error: ' + (verifyError as Error).message
          ]
        },
        { status: 500 }
      )
    }
    
    // Email options
    const mailOptions = {
      from: `"VM Polymers Website" <${process.env.EMAIL_USER}>`,
      to: process.env.CONTACT_EMAIL || process.env.EMAIL_USER,
      subject: `New Contact Inquiry - ${name}`,
      html: createEmailHTML(name, email, message),
      text: `New contact from ${name} (${email}): ${message}` // Fallback text version
    }
    
    console.log('Attempting to send email...')
    
    // Send email
    const info = await transporter.sendMail(mailOptions)
    
    console.log('✅ Email sent successfully:', info.messageId)
    
    return NextResponse.json({
      success: true,
      message: 'Email sent successfully!',
      messageId: info.messageId
    })
    
  } catch (error) {
    console.error('❌ Email sending error:', error)
    
    // Enhanced error handling
    let errorMessage = 'Failed to send email. Please try again later.'
    let details: string[] = []
    
    if (error instanceof Error) {
      console.error('Error details:', {
        message: error.message,
        code: (error as any).code,
        response: (error as any).response
      })
      
      // Specific error handling
      if (error.message.includes('Invalid login') || (error as any).code === 'EAUTH') {
        errorMessage = 'Gmail authentication failed'
        details = [
          'Your Gmail App Password is incorrect or not set up properly.',
          '',
          'To fix this:',
          '1. Go to myaccount.google.com',
          '2. Security → 2-Step Verification (enable if not enabled)',
          '3. App passwords → Generate password for "Mail"',
          '4. Copy the 16-character password to .env.local file',
          '5. Restart your development server (npm run dev)',
          '',
          'Make sure to use the App Password, NOT your regular Gmail password!'
        ]
      } else if (error.message.includes('Network') || error.message.includes('ETIMEDOUT')) {
        errorMessage = 'Network connection failed'
        details = ['Please check your internet connection and try again.']
      } else if (error.message.includes('DNS')) {
        errorMessage = 'DNS resolution failed'
        details = ['Unable to connect to Gmail servers. Please check your network.']
      }
    }
    
    return NextResponse.json(
      { 
        success: false, 
        error: errorMessage,
        details: details,
        timestamp: new Date().toISOString()
      },
      { status: 500 }
    )
  }
}
