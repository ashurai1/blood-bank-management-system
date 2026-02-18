## 📹 Demo Video

[![Video Demo](https://img.shields.io/badge/Watch-Demo-blue?style=for-the-badge&logo=youtube)](https://drive.google.com/file/d/1PDEciJ6_cduLQBmDK_WrpCXdm8xQ_zo4/view?t=4)


# BloodPulse (BloodPulse)

A modern, web-based platform designed to streamline blood donation, hospital requests, and inventory tracking. This project replaces manual documentation with a secure, real-time digital workflow.

---

## 👤 Owner & Maintainer
**Ashwani Rai**

---

## 🚀 Key Features
- **Admin Dashboard**: Manage facilities, donors, and oversee the entire system.
- **Donor Portal**: Register, track donation history, and find donation camps.
- **Facility Management**: For hospitals and blood labs to manage stock and requests.
- **Real-time Inventory**: Live tracking of blood group availability.
- **Secure Auth**: JWT-based authentication with role-based access control.

---

## 🛠️ Tech Stack
- **Frontend**: React.js, Vite, Tailwind CSS, Axios, Lucide Icons.
- **Backend**: Node.js, Express.js, MongoDB, Mongoose.
- **Auth**: JWT (JSON Web Tokens), bcryptjs.

---

## ⚙️ Setup & Installation

### 1. Prerequisites
- Node.js installed.
- MongoDB running locally or on the cloud.

### 2. Environment Configuration
Create `.env` files for both frontend and backend.

**Backend (`backend/.env`):**
```env
MONGO_URI=mongodb://localhost:27017/blood-bank-management
JWT_SECRET=your_jwt_secret
PORT=5001
```

**Frontend (`frontend/.env`):**
```env
VITE_WEBSITE_NAME="BloodPulse"
```

### 3. Quick Start (Root Directory)
I have simplified the process using a root `package.json`.

```bash
# Install all dependencies
npm run install-all

# Run both Frontend and Backend concurrently
npm run dev
```

---

## 🔑 Default Credentials
Use these accounts to test the system after seeding.

| Role | Email | Password |
|---|---|---|
| **Admin** | `ashwani@admin.com` | `ashwani` |
| **Donor** | `donor@test.com` | `donor123` |
| **Lab** | `lab@test.com` | `lab123` |

---

## 📜 License
This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.
Copyright (c) 2026 Ashwani Rai
