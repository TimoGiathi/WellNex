# WellNex Health - NCD Risk Screening & Health Dashboard

## 🏥 About WellNex Health

WellNex Health is a comprehensive Progressive Web App (PWA) designed to help users assess, monitor, and manage their risk for Non-Communicable Diseases (NCDs). Built with cutting-edge technology, the app provides personalized health insights, peer comparisons, and a supportive community to promote preventive healthcare.

## 🎯 Mission

To empower individuals with AI-powered health insights and personalized risk assessments, creating a supportive ecosystem for preventing non-communicable diseases and promoting long-term wellness.

## ✨ Key Features

### 🔐 **Authentication & Security**

- Secure user authentication with Google Sign-In
- Email/password authentication
- Protected user data and privacy

### 📊 **Personalized Health Dashboard**

- Real-time health metrics visualization
- Progress tracking and trends
- Personalized health recommendations
- Risk score monitoring

### 📋 **Comprehensive Health Assessment**

- Evidence-based NCD risk screening questionnaire
- Instant risk analysis and scoring
- Personalized health recommendations
- Medical history tracking

### 📈 **Peer Comparison Analytics**

- Compare your health metrics with similar demographics
- Anonymous benchmarking against age/gender groups
- Progress tracking against peer averages
- Motivational insights and goal setting

### 👥 **Community & Support**

- Health-focused community forum
- FAQ section with expert answers
- Peer support and experience sharing
- Health challenges and group activities

### 📚 **Educational Resources**

- Curated health guides and articles
- Evidence-based medical information
- Preventive care recommendations
- Lifestyle modification tips

### 💎 **Premium Features**

- Advanced analytics and insights
- Personalized health coaching
- Priority support and consultations
- Enhanced data export options

## 🛠 Technology Stack

- **Frontend**: Next.js 15+ (React)
- **Styling**: TailwindCSS with custom components
- **Authentication**: Firebase Auth
- **Database**: Supabase (PostgreSQL)
- **Charts**: Recharts for data visualization
- **Payments**: IntaSend integration
- **PWA**: Service Worker, Web App Manifest
- **Hosting**: Vercel-ready deployment

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ installed
- npm or yarn package manager
- Firebase project (for authentication)
- Supabase project (for database)

### Installation

1. **Clone the repository**

   ```bash
   git clone <repository-url>
   cd Project
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Environment Setup**
   Create a `.env.local` file with your configuration:

   ```env
   # Firebase Configuration
   NEXT_PUBLIC_FIREBASE_API_KEY=your-api-key
   NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your-auth-domain
   NEXT_PUBLIC_FIREBASE_PROJECT_ID=your-project-id

   # Supabase Configuration
   NEXT_PUBLIC_SUPABASE_URL=your-supabase-url
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your-supabase-anon-key

   # IntaSend Configuration
   NEXT_PUBLIC_INTASEND_PUBLIC_KEY=your-intasend-key
   ```

4. **Run the development server**

   ```bash
   npm run dev
   ```

5. **Visit the application**
   Open [http://localhost:3300](http://localhost:3300) in your browser

## 📱 Progressive Web App Features

- **Offline Functionality**: Works without internet connection
- **Install Prompt**: Can be installed on mobile devices and desktop
- **Push Notifications**: Health reminders and updates
- **App-like Experience**: Native app feel on all devices

## 🗃 Database Schema

### Users Table

- User profiles and authentication data
- Health preferences and settings
- Risk assessment history

### Questionnaire Responses

- Health assessment answers
- Risk calculation results
- Response timestamps

### Risk Scores

- Calculated NCD risk scores
- Historical risk progression
- Peer comparison data

## 🎨 UI/UX Features

- **Responsive Design**: Works on all screen sizes
- **Accessibility**: WCAG compliant design
- **Clean Interface**: Simple, intuitive navigation
- **Data Visualization**: Interactive charts and graphs
- **Modern Styling**: Professional healthcare aesthetic

## 🔒 Security & Privacy

- **Data Encryption**: All sensitive data encrypted
- **HIPAA Considerations**: Privacy-first design
- **Secure Authentication**: Firebase security protocols
- **Anonymous Analytics**: Peer comparisons without personal data exposure

## 📊 Health Metrics Tracked

- **Cardiovascular Risk**: Blood pressure, cholesterol, BMI
- **Diabetes Risk**: Blood sugar, family history, lifestyle factors
- **Lifestyle Factors**: Diet, exercise, smoking, alcohol consumption
- **Mental Health**: Stress levels, sleep quality, mood tracking

## 🌟 Target Audience

- **Health-conscious individuals** seeking preventive care
- **People at risk** for NCDs wanting early intervention
- **Healthcare providers** looking for patient engagement tools
- **Wellness enthusiasts** tracking long-term health trends

## 📈 Future Roadmap

- [ ] AI-powered health predictions
- [ ] Integration with wearable devices
- [ ] Telemedicine consultations
- [ ] Medication tracking and reminders
- [ ] Family health history tracking
- [ ] Advanced reporting for healthcare providers

## 🤝 Contributing

We welcome contributions to improve WellNex Health! Please:

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## 🙏 Acknowledgments

- World Health Organization for NCD prevention guidelines
- Medical professionals who provided expert consultation
- Open-source community for the amazing tools and libraries
- Beta testers who helped refine the user experience

## 🤖 Prompt Engineering

### Prompt used:

```

Build a Progressive Web App (PWA) using Next.js (React), TailwindCSS, Firebase, and Supabase with the following features:

>Authentication

1.User signup/login with Firebase Auth (Google & email/password).
2.Store user profiles in Supabase(Postgres).
>Health Features
1. A Screening Questionnaire for NCD risk factors:
Age, BMI, diet, physical activity, smoking/alcohol, family history.
Calculate a Risk Score and categorize users into: Low, Moderate, High risk.
Store results in Supabase and display on user’s dashboard.

>Dashboard
1.Display user risk level.
2.Personalized recommendations (lifestyle tips, diet, exercise).
3.Show progress charts (e.g., weekly check-ins).
4. Push notification reminders for daily/weekly health check-ins (use Firebase Cloud Messaging).

>Peer Comparison
1.Aggregate anonymized peer data from Supabase (average scores of other users in similar age ranges).
2. Display a comparison chart (use Recharts or Chart.js) that shows:
User’s risk score vs peer average.
Optionally break down by lifestyle factors (exercise, diet, etc.) using a radar chart.
3.Add a small note on privacy: “Your peers’ data is anonymized and aggregated.”

> Community & Resources
1.Community section with FAQ and links to WHO open data on NCDs.
2.Placeholder page for external resources (clinics, nutrition, mental health).
>Payments (Instapay Integration Placeholder)
1. Add a “Go Premium” button in the dashboard.
2.Clicking it should redirect to a placeholder Instapay link (e.g., `https://instapay.com/placeholder`).
3. Mark this clearly as `// TODO: Replace with actual Instapay API link`.

>PWA Requirements
1.Make the app installable as a PWA with a manifest and service worker.
2.Support offline caching for last questionnaire + dashboard view.

>Tech Stack
1. Frontend:Next.js + TailwindCSS + Recharts (for visualizations)
2.Backend:Supabase (Postgres)
3. Auth + Notifications: Firebase
4.Deployment: Vercel (frontend) + Supabase hosting (DB)

>UI Notes
1.Appalling, creative, vibrant, futuristic and modern UI using Tailwind.
2. Dashboard cards with rounded corners, drop shadows.
3.Responsive grid-based layout.
4. Use dummy images/icons where necessary.

>Important considerations: Some of the features listed above are only accessible after premium subscription as illustrated:
1.Free Features:
•	User signup/login (Firebase).
•	Basic NCD risk screening questionnaire.
•	Dashboard with personal risk score + basic recommendations.
•	Progress tracking (simple line chart of results over time).
•	Access to general resources & FAQs.

2.Premium Features (Unlocked via Instapay)

•	Advanced Peer Comparison: Detailed charts (bar + radar) comparing user risk vs anonymized peers.
•	Personalized Lifestyle Plan: AI-generated weekly goals (diet, exercise, stress management).
•	Reminders & Notifications: Custom push notifications for medication, exercise, hydration.
•	Downloadable Reports: Generate a personalized PDF health report to share with a doctor.
•	Exclusive Resources: Premium articles, curated videos, and verified clinic contacts.

Add a lock icon 🔒 in the UI for Premium-only features with a tooltip “Go Premium to unlock”.

> Deliverables
1. Working Next.js app with all pages wired.
2.Supabase schema for users + questionnaire + risk scores.
3.Firebase setup for auth + notifications.
4.Peer comparison chart with user vs group data.
5. Instapay payment button placeholder.

```

---

**WellNex Health** - Transforming health through technology, one assessment at a time. 🏥💻📱
