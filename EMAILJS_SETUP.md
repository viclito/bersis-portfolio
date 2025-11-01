# EmailJS Setup Guide

This guide will help you set up EmailJS to receive contact form messages.

## Step 1: Sign Up for EmailJS (Free)

1. Go to [https://www.emailjs.com/](https://www.emailjs.com/)
2. Click "Sign Up" (it's free for up to 200 emails/month)
3. Create an account using your email

## Step 2: Create an Email Service

1. After signing in, go to the [Dashboard](https://dashboard.emailjs.com/admin)
2. Click on **"Email Services"** in the left sidebar
3. Click **"Add New Service"**
4. Choose your email provider (Gmail, Outlook, etc.)
5. Follow the instructions to connect your email account
6. Give your service a name (e.g., "portfolio-contact")
7. Click **"Create Service"**

## Step 3: Create an Email Template

1. Click on **"Email Templates"** in the left sidebar
2. Click **"Create New Template"**
3. Use the following template:

   ```
   Subject: New Contact Form Message from {{from_name}}
   
   From: {{from_name}}
   Email: {{from_email}}
   
   Message:
   {{message}}
   ```

4. Set the "To Email" to your email address (where you want to receive messages)
5. Give your template a name (e.g., "contact-form")
6. Click **"Save"**

## Step 4: Get Your API Keys

1. Go to **"Account"** → **"General"** in the dashboard
2. Find your **"Public Key"** (you'll need this)

## Step 5: Configure the Contact Form

1. In the root directory of your project, create a `.env` file (if it doesn't exist)
2. Copy the content from `.env.example` to `.env`
3. Fill in your credentials:

   ```
   VITE_EMAILJS_SERVICE_ID=service_xxxxxxx
   VITE_EMAILJS_TEMPLATE_ID=template_xxxxxxx
   VITE_EMAILJS_PUBLIC_KEY=your_public_key_here
   ```

4. You can find:
   - **Service ID**: In "Email Services" → click on your service → find "Service ID"
   - **Template ID**: In "Email Templates" → click on your template → find "Template ID"
   - **Public Key**: In "Account" → "General" → "Public Key"

## Step 6: Test Your Form

1. Restart your development server if it's running
2. Fill out the contact form on your website
3. Check your email inbox - you should receive the message!

## Troubleshooting

- **Form not working?** Make sure:
  - Your `.env` file has the correct values
  - You've restarted your dev server after creating `.env`
  - Your EmailJS service is connected and verified
  - Your template variables match: `{{from_name}}`, `{{from_email}}`, `{{message}}`

- **Need help?** Check the [EmailJS Documentation](https://www.emailjs.com/docs/)

## Free Tier Limits

The free tier includes:
- 200 emails per month
- Perfect for personal portfolios!

