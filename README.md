# 📬 NotificationHub - Smart Notification Management System

![Next.js](https://img.shields.io/badge/Next.js-16.2.7-black?logo=next.js)
![React](https://img.shields.io/badge/React-18.3.1-blue?logo=react)
![Material UI](https://img.shields.io/badge/Material_UI-5.16.0-007FFF?logo=mui)
![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue?logo=typescript)
![License](https://img.shields.io/badge/License-MIT-green)

A modern, feature-rich notification management system built with Next.js 16, React 18, and Material UI. Provides intelligent notification prioritization, real-time updates, and an intuitive user experience.

## ✨ Features

### 📋 Core Features
- **Real-time Notifications** - Fetch and display notifications from REST API
- **Smart Prioritization** - AI-powered priority scoring based on recency and read status
- **Read/Unread Tracking** - Persistent read status using localStorage
- **Advanced Filtering** - Filter by type (Events, Results, Placements)
- **Search Functionality** - Real-time search across notification messages
- **Pagination** - Customizable items per page (5, 10, 20, 50)

### 🎯 Priority Features
- **Dynamic Priority Queue** - Top N notifications with customizable count (1-20)
- **Priority Score Algorithm** - Combines recency (age in hours) + read status
- **Visual Priority Indicators** - Color-coded badges and scores
- **Highest Priority Highlight** - Special visual treatment for top priority item

### 🎨 UI/UX Excellence
- **Modern Gradient Design** - Beautiful indigo/pink color scheme
- **Smooth Animations** - Fade-in, slide-up, and hover effects
- **Responsive Layout** - Perfect on desktop, tablet, and mobile
- **Glassmorphism Effects** - Modern blurred backgrounds
- **Custom Scrollbars** - Styled with gradient colors
- **Loading Skeletons** - Smooth loading states
- **Empty States** - Beautiful "no notifications" illustrations

## 🚀 Tech Stack

| Technology | Version | Purpose |
|------------|---------|---------|
| Next.js | 16.2.7 | React framework with SSR |
| React | 18.3.1 | UI library |
| TypeScript | 5.0 | Type safety |
| Material UI | 5.16.0 | Component library |
| Axios | 1.7.2 | HTTP client |
| Emotion | 11.13.0 | Styling |

## 📦 Installation

### Prerequisites
- Node.js 18.x or higher
- npm 9.x or higher

### Setup Instructions

1. **Clone the repository**
```bash
git clone https://github.com/yourusername/notification-hub.git
cd notification-hub
