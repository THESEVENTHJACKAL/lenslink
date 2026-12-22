# Product Requirements Document (PRD)

## Photographer Booking Marketplace Website

**Document status:** Product definition / MVP\
**Product type:** Responsive web marketplace\
**Working name:** LensLink (placeholder)\
**Version:** 1.0\
**Primary users:** People and organisations booking photographers;
professional photographers and photography studios

------------------------------------------------------------------------

## 1. Product Overview

LensLink is a two-sided marketplace that helps customers discover,
compare, and book photographers for events, portraits, commercial work,
and other photography needs. Photographers can create professional
profiles, showcase portfolios, publish service packages, manage
availability, receive booking requests, and get paid through the
platform.

The experience should feel visual, trustworthy, calm, and effortless.
Customers should be able to understand a photographer's style, pricing,
availability, and credibility without having to dig through cluttered
pages or exchange numerous messages.

### Product vision

Make finding and booking the right photographer as easy and reassuring
as booking a trusted service online.

### Core value proposition

-   **For customers:** Find photographers whose style, location,
    services, and price fit the job; book with clear expectations and
    secure payment.
-   **For photographers:** Build a professional online presence, attract
    suitable clients, manage bookings, and receive payments in one
    place.

------------------------------------------------------------------------

## 2. Goals and Success Measures

### Product goals

1.  Reduce the time and effort required to find a suitable photographer.
2.  Help customers make informed decisions through portfolios,
    transparent packages, reviews, and clear booking details.
3.  Give photographers simple tools to present their work and manage
    their business.
4.  Make booking, communication, payment, and post-session review feel
    connected.
5.  Build trust through verified profiles, clear policies, and reliable
    support.

### Key performance indicators

-   Visitor-to-sign-up conversion rate.
-   Search-to-photographer-profile click-through rate.
-   Profile-to-booking-request conversion rate.
-   Booking completion rate.
-   Percentage of booking requests accepted by photographers.
-   Average time from booking request to photographer response.
-   Customer cancellation and dispute rates.
-   Repeat booking rate.
-   Customer satisfaction and review scores.
-   Photographer activation and monthly active photographer rates.

------------------------------------------------------------------------

## 3. User Types and Roles

### 3.1 Customer

A person or organisation looking to hire a photographer.

Typical needs: - Find photographers by location, photography type, date,
and budget. - Review portfolios and compare photographers. - Understand
exactly what is included in a package. - Ask questions before
committing. - Request or confirm a booking. - Pay securely and track
booking status. - Review the photographer after the job.

### 3.2 Photographer

An individual photographer or photography business offering services.

Typical needs: - Create and manage a professional profile. - Upload and
organise portfolio images. - List services, packages, prices, and
add-ons. - Set service areas and availability. - Receive, accept,
decline, or discuss booking requests. - Communicate with customers. -
Track payments, bookings, and earnings. - Build credibility through
verified details and customer reviews.

### 3.3 Administrator

The internal platform operator responsible for marketplace quality and
safety.

Typical needs: - Review photographer applications and verification
submissions. - Manage users, listings, categories, and reported
content. - Monitor bookings, refunds, disputes, and platform activity. -
Configure fees, policies, and featured placements. - Access operational
and marketplace performance reports.

------------------------------------------------------------------------

## 4. Scope and Priorities

### MVP --- required for launch

-   Customer and photographer registration and login.
-   Role selection and role-specific onboarding.
-   Photographer profiles and portfolio galleries.
-   Photography categories and service listings.
-   Search, filters, and sorting.
-   Photographer detail pages.
-   Service packages and transparent pricing.
-   Availability calendar or date-availability request.
-   Booking request and booking status management.
-   Customer--photographer messaging.
-   Payment integration and payment status tracking.
-   Customer reviews and ratings after completed bookings.
-   Email notifications and in-app notifications.
-   Basic admin dashboard and moderation tools.
-   Responsive layouts for desktop, tablet, and mobile.

### Phase 2 --- after validating the MVP

-   Instant booking for photographers who enable it.
-   Map-based discovery and distance filters.
-   Saved photographers and comparison lists.
-   Discount codes, gift cards, and promotional campaigns.
-   Photographer analytics and business insights.
-   Automated reminders and calendar integrations.
-   Team or studio accounts with multiple photographers.
-   Packages for recurring commercial work.
-   Referral and loyalty programmes.

### Future possibilities

-   Native mobile applications.
-   AI-assisted photographer discovery based on visual style and
    customer brief.
-   AI-generated booking brief and quote assistance.
-   Video and short-form content creator categories.
-   Multi-city and international booking support.
-   Corporate accounts and procurement workflows.

------------------------------------------------------------------------

## 5. Core Customer Journey

1.  Customer visits the homepage.
2.  Customer selects a photography category or enters a search phrase.
3.  Customer adds a location, date, and optional budget.
4.  Search results show relevant photographers with portfolio previews,
    starting prices, ratings, and availability indicators.
5.  Customer opens a profile and explores the portfolio, packages,
    reviews, and policies.
6.  Customer selects a package or submits a booking brief.
7.  Customer chooses a date, time, location, and any add-ons.
8.  Customer sends a booking request or books instantly where enabled.
9.  Photographer accepts, declines, or asks a question.
10. Once accepted, customer completes the required payment.
11. Both parties receive confirmation and booking details.
12. Customer and photographer use the booking page and messages to
    coordinate.
13. After the session, the booking is marked complete.
14. Customer is invited to leave a review.

The interface must clearly show the current booking status and the next
action required from each party.

------------------------------------------------------------------------

## 6. Core Photographer Journey

1.  Photographer selects **Join as a Photographer**.
2.  Photographer creates an account and verifies their email or phone.
3.  Photographer completes profile information.
4.  Photographer selects photography categories and service locations.
5.  Photographer uploads portfolio images.
6.  Photographer creates service packages, prices, inclusions, and
    add-ons.
7.  Photographer sets availability and booking preferences.
8.  Photographer submits the profile for review if verification is
    required.
9.  Photographer receives booking requests.
10. Photographer reviews the brief and accepts, declines, or messages
    the customer.
11. Photographer completes the job and updates booking status.
12. Photographer tracks payment and receives a review.

Onboarding should be broken into short, understandable steps with a
progress indicator. Photographers should be able to save a draft and
finish later.

------------------------------------------------------------------------

## 7. Functional Requirements

### 7.1 Homepage and discovery

The homepage should immediately communicate what the marketplace does
and guide visitors into discovery.

Required elements: - Clear headline and primary search bar. - Search
inputs for service/category, location, and date. - Popular photography
categories. - Curated or featured photographers. - Explanation of how
booking works. - Trust signals such as verified profiles, secure
payments, and reviewed bookings. - Customer and photographer calls to
action. - Footer with help, policies, contact, and social links.

The homepage should prioritise search and discovery rather than long
blocks of marketing text.

### 7.2 Authentication and account management

-   Register using email and password.
-   Support phone verification where appropriate.
-   Login, logout, password reset, and secure session handling.
-   Allow a user to update profile and contact details.
-   Allow users to switch between customer and photographer capabilities
    if the business rules permit.
-   Provide account deletion and privacy controls.
-   Require acceptance of terms and privacy policy during registration.

### 7.3 Photographer profile

Each photographer profile should include:

-   Profile photo or brand logo.
-   Display name or studio name.
-   Short introduction and biography.
-   Location and service radius or service areas.
-   Photography specialities.
-   Years of experience (optional).
-   Portfolio gallery.
-   Starting price and available packages.
-   Availability indicator.
-   Average rating and review count.
-   Verification status, where applicable.
-   Languages spoken (optional).
-   Equipment or approach information (optional).
-   Response-time indicator, based on actual platform activity.
-   Booking and cancellation policies.
-   Contact or booking call to action.

Photographers must be able to preview their public profile before
publishing it.

### 7.4 Portfolio management

-   Upload multiple images.
-   Add captions and optional project titles.
-   Organise images into albums or categories.
-   Reorder images and choose a cover image.
-   Remove or replace images.
-   Optimise image sizes for fast loading while preserving quality.
-   Provide clear upload limits and supported file types.
-   Require photographers to confirm they have the rights or permission
    to publish uploaded content.
-   Provide reporting and moderation for inappropriate or misleading
    content.

Portfolio images should be prominent. The gallery must support
high-quality viewing without making the page slow or difficult to use.

### 7.5 Photography categories

Initial categories may include:

-   Weddings and engagements.
-   Events and parties.
-   Portraits and headshots.
-   Family and maternity.
-   Graduation.
-   Fashion and editorial.
-   Product and e-commerce.
-   Food and hospitality.
-   Real estate and architecture.
-   Corporate and brand photography.
-   Sports and action.
-   Travel and lifestyle.

Administrators should be able to add, edit, reorder, or disable
categories without a code deployment.

### 7.6 Services, packages, and pricing

Photographers should be able to create one or more packages.

Each package should support: - Package name. - Price and currency. -
Short description. - Duration or coverage hours. - Number of edited
images, if applicable. - Delivery method and estimated delivery time. -
Included services. - Optional add-ons and their prices. - Deposit or
payment terms. - Any relevant limitations.

Pricing must be displayed clearly. If a photographer uses custom quotes,
the listing should say **Request a quote** rather than displaying a
misleading price.

The platform should distinguish between: - Starting price. - Fixed
package price. - Add-on price. - Custom quote. - Deposit due now. -
Remaining balance.

### 7.7 Search, filters, and sorting

Customers should be able to search by: - Photography category. - City,
area, or service location. - Event or session date. - Budget range. -
Photographer or studio name.

Useful filters: - Available on selected date. - Price range. - Rating. -
Verified photographers. - Photography speciality. - Distance or service
area. - Instant booking enabled. - Language, where provided.

Sorting options: - Recommended. - Highest rated. - Price: low to high. -
Price: high to low. - Most reviewed. - Recently active.

Search results should show useful information at a glance: - Strong
portfolio image. - Photographer/studio name. - Main speciality. -
Location. - Starting price. - Rating and review count. - Verification
badge, if applicable. - Availability or response status.

Provide helpful empty states with suggestions to broaden the search or
change the date.

### 7.8 Booking management

A booking request should collect: - Selected photographer and package. -
Requested date and start time. - Estimated duration. - Event/session
type. - Venue or location. - Customer's brief and special
requirements. - Number of people or expected coverage, where relevant. -
Selected add-ons. - Budget or quote expectations, if relevant.

Booking statuses: - Draft. - Request sent. - Awaiting photographer
response. - More information requested. - Accepted / awaiting payment. -
Confirmed. - In progress (optional). - Completed. - Declined. -
Cancelled. - Disputed. - Refunded.

Rules: - A booking request does not become confirmed until the
photographer accepts and the required payment condition is met. - The
customer must see the next step and any payment deadline. -
Photographers must be able to decline a request with an optional
reason. - Prevent conflicting confirmed bookings where calendar
availability is managed on the platform. - Record status changes with
timestamps. - Send notifications when a booking changes status. - Make
cancellation and refund terms visible before payment.

### 7.9 Availability calendar

-   Photographers can mark dates and time ranges as available or
    unavailable.
-   Customers can request a date and see whether it is marked available,
    unavailable, or needs confirmation.
-   Availability should be checked again when a booking is submitted and
    accepted.
-   Prevent double-booking of confirmed appointments.
-   Allow photographers to update availability without editing their
    entire profile.

For the MVP, a simple availability calendar and manual confirmation are
acceptable. External calendar synchronisation can be added later.

### 7.10 Messaging

-   Customers and photographers can message each other about a booking.
-   Messages should be grouped by conversation and linked to the
    relevant booking where possible.
-   Show sent time and read status where supported.
-   Notify users of new messages.
-   Support text and a limited set of safe attachments in a later
    iteration.
-   Provide report and block controls.
-   Keep contact details and payment guidance clear so users understand
    which transactions are protected by the platform.

### 7.11 Payments and payouts

Integrate a reputable payment provider that supports the launch market
and the platform's business model.

Required capabilities: - Display the amount due before checkout. -
Support full payment or deposit plus balance, depending on package
rules. - Show payment success, pending, and failure states. - Generate a
booking/payment reference. - Keep a transaction record for customer,
photographer, and admin. - Define platform commission or service fees
transparently. - Support refunds and cancellation adjustments. - Provide
a photographer payout record and payout status. - Use provider-hosted or
tokenised payment flows; do not store raw card details.

Payment provider selection, supported currencies, settlement timing,
chargeback handling, and any escrow-like arrangement must be confirmed
before implementation. Do not describe funds as held in escrow unless
the selected provider and legal structure genuinely support it.

### 7.12 Reviews and ratings

-   Only customers with eligible completed bookings can submit a review.
-   Allow a star rating and written feedback.
-   Optionally collect separate ratings for professionalism,
    communication, quality, and punctuality.
-   Display verified-booking status on eligible reviews.
-   Allow users to report reviews.
-   Give photographers a professional response option.
-   Administrators can investigate and moderate reviews under a
    published policy.
-   Do not allow photographers to review their own profiles or
    manipulate ratings.

### 7.13 Notifications

Send notifications for: - Account verification. - Booking request
received. - Booking accepted or declined. - Request for more
information. - Payment required, successful, or failed. - Upcoming
booking reminder. - New message. - Booking cancellation or refund
update. - Review invitation. - Important account or policy updates.

Channels: - In-app notifications. - Email notifications. - SMS or
messaging-app notifications where supported and consented to.

Users should be able to manage non-essential notification preferences.

### 7.14 Customer dashboard

The customer dashboard should provide: - Upcoming bookings. - Pending
booking requests. - Past bookings. - Saved photographers. - Messages. -
Payment and refund history. - Review prompts. - Account and notification
settings.

The most important current booking should be easy to find, with a clear
status and next action.

### 7.15 Photographer dashboard

The photographer dashboard should provide: - Booking requests requiring
action. - Upcoming bookings. - Calendar and availability. - Portfolio
and profile completion status. - Services and package management. -
Messages. - Earnings and payout history. - Reviews and ratings. - Basic
performance insights.

Prioritise actions over decorative analytics. A photographer should be
able to identify and respond to a new booking request immediately.

### 7.16 Admin dashboard

Administrators should be able to: - Search and view customer and
photographer accounts. - Review and approve or reject verification
submissions. - Suspend or reactivate accounts. - Manage categories and
featured listings. - Review reported profiles, images, messages, and
reviews. - View booking and payment records. - Track refund and dispute
cases. - Configure platform commission and relevant marketplace
settings. - View key marketplace metrics. - Maintain an audit trail for
sensitive administrative actions.

Use role-based permissions so staff only access the functions required
for their responsibilities.

------------------------------------------------------------------------

## 8. UI/UX and Visual Design Direction

### 8.1 Design principles

The website should feel like a curated creative marketplace, not a
generic classifieds directory.

1.  **Visual-first:** Photography is the product. Use large,
    high-quality images and balanced galleries.
2.  **Natural and welcoming:** Use warm neutrals, soft contrast, and
    human language.
3.  **Simple navigation:** Keep the primary navigation short and
    predictable.
4.  **Trust through clarity:** Show prices, package inclusions, reviews,
    policies, and booking status clearly.
5.  **Low friction:** Avoid unnecessary steps, repeated questions, and
    oversized forms.
6.  **Consistent interaction:** Buttons, forms, cards, filters, and
    status labels should behave consistently.
7.  **Accessible by default:** Ensure readable text, keyboard support,
    visible focus states, and sufficient contrast.

### 8.2 Suggested visual identity

**Overall feel:** Elegant, modern, warm, editorial, creative, and
trustworthy.

Suggested palette: - Warm ivory / off-white for main backgrounds. - Soft
sand or beige for secondary surfaces. - Deep charcoal or espresso for
primary text. - Muted terracotta or warm amber as a restrained accent. -
Soft olive or muted green for positive status indicators.

Use accent colours sparingly. Photography should provide most of the
colour and visual energy.

Typography: - A refined display typeface for large headings. - A highly
readable sans-serif for body text, forms, navigation, and controls. -
Clear type scale with generous line height.

Imagery: - Use authentic, diverse photography examples. - Prioritise
strong portfolio previews over generic stock imagery. - Avoid
overcrowded image grids. - Use consistent image ratios in search cards,
with larger flexible layouts on profile pages.

### 8.3 Layout and navigation

Suggested top navigation: - Discover - Categories - How it works -
Become a photographer - Sign in - Primary action: **Find a
photographer**

After login, show role-appropriate dashboard navigation.

Use a restrained header that remains easy to access. On mobile, collapse
navigation into a clear menu and keep the main booking action prominent.

### 8.4 Key page layouts

**Homepage** - Spacious hero section with a clear value proposition and
prominent search. - Photography category tiles. - Curated photographer
cards. - Short how-it-works section. - Trust and safety information. -
Photographer recruitment section. - Simple footer.

**Search results** - Search summary at the top. - Filters in a sidebar
on desktop and a filter drawer on mobile. - Clean grid of photographer
cards. - Portfolio image as the main visual anchor. - Compact, readable
details and clear call to action. - Pagination or accessible load-more
behaviour.

**Photographer profile** - Large cover or portfolio image. -
Photographer identity, location, speciality, rating, and starting
price. - Clear booking action. - Portfolio gallery. - About section. -
Packages and add-ons. - Availability. - Reviews. - Policies and
frequently asked questions.

**Booking flow** - A short, guided sequence. - Show a progress
indicator. - Keep a visible booking summary. - Allow users to go back
without losing entered details. - Clearly separate request submission
from payment and final confirmation.

**Dashboards** - Use simple cards and tables with clear labels. - Place
urgent actions at the top. - Use readable status chips. - Avoid
unnecessary charts in the MVP.

### 8.5 Interaction details

-   Buttons should have clear labels such as **View profile**, **Request
    booking**, and **Send message**.
-   Use skeleton loading states for photographer cards and galleries.
-   Provide clear success, error, and empty states.
-   Confirm destructive actions such as deleting a portfolio item or
    cancelling a booking.
-   Preserve form data when validation fails.
-   Use inline validation with helpful explanations.
-   Make image galleries usable with keyboard and touch.
-   Do not rely on colour alone to communicate booking status.

### 8.6 Responsive behaviour

Design mobile-first and support: - Small mobile screens. - Large mobile
screens. - Tablets. - Laptop and desktop screens.

On mobile: - Use a single-column result layout where needed. - Make
filters accessible through a drawer. - Keep booking actions easy to
reach without covering important content. - Use appropriately sized tap
targets. - Avoid horizontal scrolling except within intentional image
galleries.

------------------------------------------------------------------------

## 9. Information Architecture

### Public website

-   Home
-   Discover photographers
-   Search results
-   Photography categories
-   Photographer profile
-   How it works
-   Become a photographer
-   About
-   Help centre / FAQ
-   Contact
-   Terms of service
-   Privacy policy
-   Cancellation and refund policy

### Customer account

-   Dashboard
-   My bookings
-   Booking details
-   Messages
-   Saved photographers
-   Payments
-   Reviews
-   Profile and settings

### Photographer account

-   Overview
-   Booking requests
-   Bookings
-   Calendar
-   Messages
-   My profile
-   Portfolio
-   Services and packages
-   Earnings and payouts
-   Reviews
-   Settings

### Admin

-   Overview
-   Users
-   Photographer verification
-   Listings and categories
-   Bookings
-   Payments and refunds
-   Reports and moderation
-   Reviews
-   Marketplace settings
-   Analytics and audit log

------------------------------------------------------------------------

## 10. Data Model --- Main Entities

The implementation should define a relational data model around these
entities:

-   **User:** Identity, login details, role, contact details, account
    status, timestamps.
-   **CustomerProfile:** Customer-specific information and preferences.
-   **PhotographerProfile:** Public identity, biography, location,
    service areas, specialities, verification status.
-   **PortfolioItem:** Image location, caption, category, order,
    moderation status.
-   **PhotographyCategory:** Category name, description, icon/image,
    active status.
-   **ServicePackage:** Photographer, name, description, price,
    duration, inclusions, active status.
-   **PackageAddOn:** Add-on name, price, description, package
    relationship.
-   **AvailabilitySlot:** Photographer, date, start/end time,
    availability status.
-   **Booking:** Customer, photographer, package, date, location, brief,
    price breakdown, status.
-   **Message / Conversation:** Participants, booking reference, message
    content, timestamps, read state.
-   **Payment:** Booking, provider reference, amount, currency, status,
    payment type.
-   **Payout:** Photographer, amount, provider reference, status, dates.
-   **Review:** Booking, customer, photographer, rating, comment,
    moderation status.
-   **Notification:** Recipient, type, content, read state, timestamp.
-   **VerificationRecord:** Photographer, submitted evidence metadata,
    review status, admin decision.
-   **Report:** Reporting user, reported item/user, reason, status,
    resolution.
-   **AuditLog:** Actor, action, target, timestamp, relevant metadata.

Sensitive payment credentials and identity documents should not be
stored in ordinary application tables. Store only what is necessary and
use the payment or verification provider's secure mechanisms.

------------------------------------------------------------------------

## 11. Non-Functional Requirements

### Performance

-   Optimise image delivery using responsive sizes and modern formats.
-   Lazy-load images below the fold.
-   Keep search and profile pages fast on typical mobile connections.
-   Use caching where appropriate.
-   Define measurable performance budgets during technical design.

### Security and privacy

-   Use HTTPS throughout.
-   Hash passwords with a modern, secure password-hashing algorithm.
-   Apply role-based access control.
-   Validate and sanitise user input.
-   Protect against common web vulnerabilities, including injection,
    cross-site scripting, and cross-site request forgery.
-   Rate-limit authentication, messaging, and booking endpoints.
-   Secure file uploads and restrict file types and sizes.
-   Keep payment processing with a compliant provider.
-   Provide privacy, consent, retention, and account deletion processes
    appropriate to the launch jurisdiction.
-   Maintain backups and a documented recovery process.

### Reliability

-   Use transactional handling for booking and payment state changes.
-   Make payment webhooks idempotent.
-   Log errors and important system events.
-   Provide graceful failure messages and retry behaviour.
-   Monitor uptime and critical booking/payment flows.

### Accessibility

-   Aim for WCAG 2.2 AA.
-   Support keyboard navigation.
-   Provide alt text for meaningful portfolio and interface images.
-   Maintain readable contrast and scalable text.
-   Label form controls and communicate validation errors clearly.

### Scalability

-   Structure the system to support growth in photographers, images,
    bookings, and locations.
-   Store images in object storage or a suitable media service.
-   Keep search and filtering architecture extensible.
-   Separate payment and notification integrations behind service
    interfaces where practical.

------------------------------------------------------------------------

## 12. Trust, Safety, and Marketplace Quality

-   Verify email or phone numbers.
-   Offer optional or required identity/business verification based on
    risk and local requirements.
-   Clearly distinguish verified information from self-reported profile
    claims.
-   Allow users to report suspicious profiles, images, messages, or
    reviews.
-   Publish clear cancellation, refund, dispute, and no-show policies.
-   Provide a support process for booking disputes.
-   Keep an audit trail of admin actions and important booking changes.
-   Do not imply that every photographer is verified if only some
    verification checks are completed.
-   Explain which bookings and payments are covered by platform support.

------------------------------------------------------------------------

## 13. Business Model and Marketplace Rules

Potential revenue models: - Commission on completed bookings. - Customer
service fee. - Photographer subscription for enhanced tools or
visibility. - Paid featured placement, clearly labelled as sponsored. -
Optional promotional packages.

Recommended MVP approach: - Start with a clearly disclosed commission on
completed bookings, subject to payment-provider and local regulatory
requirements. - Avoid charging photographers for basic profile creation
during initial marketplace growth. - Keep organic ranking distinct from
paid promotion. - Show all fees before the customer confirms payment.

The exact commission, refund allocation, payout schedule, tax treatment,
and payment flow must be decided before launch.

------------------------------------------------------------------------

## 14. Analytics and Event Tracking

Track key events, while respecting consent and privacy requirements:

-   Homepage search submitted.
-   Search filters applied.
-   Photographer card opened.
-   Photographer profile viewed.
-   Portfolio image opened.
-   Package selected.
-   Booking form started.
-   Booking request submitted.
-   Booking accepted or declined.
-   Checkout started.
-   Payment succeeded or failed.
-   Message sent.
-   Booking completed or cancelled.
-   Review submitted.
-   Photographer onboarding started and completed.

Use these events to identify friction in discovery, booking, and
photographer activation.

------------------------------------------------------------------------

## 15. Acceptance Criteria

The MVP is ready for release when:

1.  Customers can register, log in, and manage their accounts.
2.  Photographers can register and create a complete public profile.
3.  Photographers can upload, organise, and remove portfolio images.
4.  Photographers can publish service packages with clear pricing.
5.  Customers can search and filter photographers by category and
    location.
6.  Customers can view a photographer's portfolio, packages, reviews,
    and policies.
7.  Customers can submit a booking request with all essential details.
8.  Photographers can accept, decline, or request more information.
9.  The platform prevents conflicting confirmed bookings where its
    calendar is authoritative.
10. Customers can pay through the integrated payment provider.
11. Booking and payment statuses remain consistent after provider
    callbacks or webhook retries.
12. Customers and photographers can communicate through the platform.
13. Eligible customers can review completed bookings.
14. Both parties receive relevant booking and payment notifications.
15. Administrators can moderate profiles and reviews and manage reported
    content.
16. Core journeys work on supported mobile, tablet, and desktop screen
    sizes.
17. Critical accessibility, security, backup, and monitoring checks are
    completed.

------------------------------------------------------------------------

## 16. Suggested MVP Release Plan

### Stage 1 --- Product foundation

-   Confirm target launch location, categories, payment provider,
    currency, fees, and policies.
-   Finalise user flows and wireframes.
-   Establish design system and database structure.
-   Implement authentication and account roles.

### Stage 2 --- Marketplace discovery

-   Build photographer profiles and portfolio management.
-   Build categories, search, filters, and profile pages.
-   Build photographer onboarding and package management.

### Stage 3 --- Booking and communication

-   Build availability management.
-   Build booking requests and status transitions.
-   Build messaging and notifications.

### Stage 4 --- Payments and trust

-   Integrate payments and payout tracking.
-   Add reviews, verification, reporting, and admin moderation.
-   Implement cancellation and refund workflows.

### Stage 5 --- Quality assurance and launch

-   Test customer and photographer journeys end to end.
-   Test payment success, failure, retry, refund, and webhook scenarios.
-   Test responsive layouts and accessibility.
-   Run security checks and performance optimisation.
-   Launch with a controlled group of photographers and customers.
-   Collect feedback and prioritise improvements.

------------------------------------------------------------------------

## 17. Important Product Decisions to Confirm

These decisions should be finalised before development begins:

1.  **Launch geography:** One city, one country, or multiple markets?
2.  **Currency and payments:** Which currencies and payment methods must
    be supported?
3.  **Booking model:** Request-and-accept only, instant booking, or
    both?
4.  **Payment model:** Full payment, deposit, or flexible package-based
    payment?
5.  **Photographer verification:** Which checks are required, and which
    are optional?
6.  **Platform fee:** What commission or service fee will apply?
7.  **Payout timing:** When do photographers receive funds?
8.  **Cancellation rules:** What are the refund and cancellation
    windows?
9.  **Location handling:** Will customers search by city, neighbourhood,
    radius, or all three?
10. **Dispute support:** What evidence and process will be used when a
    booking is disputed?

------------------------------------------------------------------------

## 18. Final Product Experience

The marketplace should make three things feel effortless:

-   **Discover:** Customers can quickly find photographers whose work
    matches their vision.
-   **Trust:** Customers can understand the photographer, package,
    price, reviews, and policies before booking.
-   **Book:** Customers and photographers can agree on the details,
    confirm the booking, communicate, and complete payment without
    confusion.

The strongest version of this product is not the one with the most
features. It is the one where the portfolio makes the first impression,
the information builds confidence, and the booking process feels natural
from beginning to end.
