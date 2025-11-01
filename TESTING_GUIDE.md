# Suba Designs & Decoration - Feature Testing Guide

## Prerequisites
Make sure you've run:
\`\`\`bash
npm install
npm run dev
\`\`\`

Your app should be running at `http://localhost:5173`

---

## 1. WHATSAPP CONTACT FORM TESTING

### Test Case 1.1: Email Submission
1. Go to **Contact Page** (`/contact`)
2. Fill in the form with:
   - Name: John Doe
   - Email: johndoe@gmail.com
   - Phone: 9876543210
   - Event Type: Wedding
   - Event Date: 2025-06-15
   - Venue: Delhi Convention Center
   - Guest Count: 500
   - Budget: 5 Lakhs
   - Message: Looking for luxury wedding decoration

3. Click "Send Inquiry"
4. **Expected Result:**
   - Success message appears
   - Email sent to: subadesigndecoration@gmail.com
   - Auto-reply sent to: johndoe@gmail.com
   - "Chat on WhatsApp" button appears

### Test Case 1.2: WhatsApp Chat Redirect
1. After form submission (Test 1.1)
2. Click "Chat on WhatsApp" button
3. **Expected Result:**
   - WhatsApp Web opens (or WhatsApp app on mobile)
   - Pre-filled message shows:
     \`\`\`
     Hello! I'm interested in booking for my event.
     
     Name: John Doe
     Email: johndoe@gmail.com
     Phone: 9876543210
     Event Type: Wedding
     Event Date: 2025-06-15
     Venue: Delhi Convention Center
     Guest Count: 500
     Budget: 5 Lakhs
     
     Message: Looking for luxury wedding decoration
     
     Please confirm availability and pricing.
     \`\`\`
   - WhatsApp number: +919035948632 (owner's number)
   - User just needs to click "Send" button

---

## 2. WHATSAPP VENUE BOOKING - SERVICES PAGE

### Test Case 2.1: Premium Package Booking
1. Go to **Services Page** (`/services`)
2. Find any premium package with "Book This Venue" button
3. Click "Book This Venue" button
4. **Expected Result:**
   - WhatsApp Web opens
   - Pre-filled message shows:
     \`\`\`
     I'm interested in booking [Package Name] for my wedding celebration.
     
     Package: [Full Package Name]
     Guest Count: 300-500
     Budget Range: As per package
     
     Please share availability and complete pricing details.
     \`\`\`
   - WhatsApp number: +919035948632
   - User clicks "Send" to contact owner

### Test Case 2.2: Multiple Package Bookings
1. Go to **Services Page**
2. Click "Book This Venue" on different packages
3. **Expected Result:**
   - Each button correctly shows different package names in the message
   - All redirect to same WhatsApp owner number
   - No errors or console logs

---

## 3. WHATSAPP VENUE BOOKING - PORTFOLIO PAGE

### Test Case 3.1: Portfolio Item Booking
1. Go to **Portfolio Page** (`/portfolio`)
2. Find any venue/portfolio item card
3. Click "Book This Venue" button
4. **Expected Result:**
   - WhatsApp Web opens
   - Pre-filled message shows:
     \`\`\`
     I'm interested in booking [Venue Name] for my wedding.
     
     Venue: [Venue Name]
     Guest Count: [Shows number from portfolio]
     
     Please share availability, packages, and pricing details.
     \`\`\`
   - WhatsApp number: +919035948632
   - User clicks "Send"

### Test Case 3.2: Portfolio Gallery & Booking
1. View different portfolio items
2. Each should have "Book This Venue" button
3. Click multiple buttons
4. **Expected Result:**
   - All work without errors
   - Each shows correct venue information
   - WhatsApp opens every time

---

## 4. BLOG & SEO TESTING

### Test Case 4.1: Blog Posts Display
1. Go to **Blog Page** (`/blog`)
2. **Expected Result:**
   - All 8 blog posts display correctly
   - Category filter works (Suba Events, Suba Designs, Marriage Events, Wedding Planning)
   - Search functionality filters by keywords

### Test Case 4.2: Individual Blog Post
1. Click on any blog post
2. **Expected Result:**
   - Loads blog post page (`/blog/[id]`)
   - Shows title, author, date, content
   - Related posts show at bottom
   - Breadcrumb navigation works

### Test Case 4.3: SEO Meta Tags
1. Right-click on any page > "View Page Source"
2. Search for: `<meta name="description"`
3. **Expected Result:**
   - Page has unique meta description
   - Title tag shows page-specific title
   - Open Graph tags present (og:title, og:description, og:image)
   - Canonical URL correct

---

## 5. BROWSER CONSOLE TESTING

### Test Case 5.1: Check for Errors
1. Open DevTools: F12 or Right-click > Inspect
2. Go to **Console** tab
3. Navigate through all pages
4. **Expected Result:**
   - NO red error messages
   - NO "Failed to load" warnings
   - NO undefined variables

### Test Case 5.2: Check Network Requests
1. Open DevTools > **Network** tab
2. Click "Book This Venue" or "Send Inquiry"
3. **Expected Result:**
   - All requests show status 200-201
   - Email API calls succeed
   - WhatsApp link opens without errors

---

## 6. MOBILE RESPONSIVENESS TESTING

### Test Case 6.1: Contact Form Mobile
1. Open DevTools > Toggle Device Toolbar (Ctrl+Shift+M)
2. Set to iPhone 12 view
3. Go to **Contact Page**
4. **Expected Result:**
   - Form is fully responsive
   - All inputs are tappable
   - Buttons have good touch targets (min 48px)
   - No horizontal scroll

### Test Case 6.2: Services & Portfolio Mobile
1. Toggle Device Toolbar
2. Go to **Services** and **Portfolio** pages
3. **Expected Result:**
   - "Book This Venue" buttons responsive
   - WhatsApp logo visible
   - Links work on mobile
   - Layout adapts properly

### Test Case 6.3: WhatsApp on Mobile
1. On mobile device (iOS or Android)
2. Go to **Services** page
3. Click "Book This Venue"
4. **Expected Result:**
   - Opens WhatsApp app (not web)
   - Pre-filled message appears in chat
   - User can see owner's number

---

## 7. QUICK CHECKLIST

### Contact Form ✓
- [ ] Form validation works
- [ ] Email sent successfully
- [ ] WhatsApp button appears after submission
- [ ] WhatsApp pre-filled message correct
- [ ] Auto-reply email received by user

### Services Page ✓
- [ ] All packages display
- [ ] "Book This Venue" buttons visible
- [ ] WhatsApp logo displays
- [ ] Clicking button opens WhatsApp
- [ ] Pre-filled message shows correct package name

### Portfolio Page ✓
- [ ] All venue cards display
- [ ] Images load properly
- [ ] "Book This Venue" buttons visible
- [ ] WhatsApp functionality works
- [ ] Guest count shows in message

### Blog ✓
- [ ] All posts display
- [ ] Category filter works
- [ ] Search functionality works
- [ ] Individual posts load
- [ ] SEO tags present

### General ✓
- [ ] No console errors
- [ ] Mobile responsive
- [ ] All links work
- [ ] Smooth animations
- [ ] Fast loading

---

## TROUBLESHOOTING

### Issue: "Failed to load framer-motion"
**Solution:**
\`\`\`bash
npm install
npm run dev
\`\`\`

### Issue: WhatsApp link not opening
**Solution:**
- Check if WhatsApp Web is installed
- Try on mobile device (works better)
- Check internet connection

### Issue: Email not sending
**Solution:**
- Check EmailJS is configured correctly
- Verify email credentials in `.env`
- Check spam folder
- Check console for error messages

### Issue: Pre-filled message not showing
**Solution:**
- Clear browser cache (Ctrl+Shift+Delete)
- Try incognito window
- Check WhatsApp config has correct owner number

---

## DEPLOYMENT CHECKLIST

Before deploying to production:
- [ ] All tests pass
- [ ] No console errors
- [ ] Mobile responsive verified
- [ ] WhatsApp number updated to owner's actual number
- [ ] Email credentials working
- [ ] SEO metadata correct
- [ ] Sitemap generated
- [ ] robots.txt configured
