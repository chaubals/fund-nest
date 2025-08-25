# 🏡 FundNest

> A modern mortgage planning application built with Angular

**Status:** 🚧 In Development

## Overview

FundNest is a comprehensive mortgage planning platform designed to simplify the home buying journey. The application provides users with real-time mortgage rates, personalized loan calculations, and intuitive planning tools to make informed decisions about their home financing.

## ✨ Features

- 🔐 **User Authentication** - Secure login and user management
- 📊 **Live Mortgage Rates** - Real-time rate tracking and comparison
- 🧮 **Mortgage Calculator** - Personalized loan calculations
- 📈 **Planning Dashboard** - Visual tools for mortgage planning
- 📱 **Responsive Design** - Optimized for all devices

## 🛠️ Tech Stack

- **Frontend:** Angular 19.2.1
- **Language:** TypeScript
- **Styling:** CSS/SCSS
- **Build Tool:** Angular CLI

## 🚀 Getting Started

### Prerequisites

- Node.js (v18+)
- npm or yarn
- Angular CLI

### Installation

1. Clone the repository
```bash
git clone https://github.com/yourusername/fund-nest.git
cd fund-nest
```

2. Install dependencies
```bash
npm install
```

3. Start the development server
```bash
ng serve
```

4. Open your browser and navigate to `http://localhost:4200/`

## 📝 Development

### Available Scripts

| Command | Description |
|---------|-------------|
| `ng serve` | Start development server |
| `ng build` | Build for production |
| `ng test` | Run unit tests |
| `ng lint` | Lint code |
| `ng generate component [name]` | Generate new component |

### Project Structure

```
├── .vscode/           # VS Code configuration
├── public/            # Static assets
├── src/
│   ├── app/
│   │   ├── components/
│   │   │   ├── layout/        # Layout component
│   │   │   ├── login/         # Authentication components
│   │   │   ├── master/        # Master components
│   │   │   └── model/
│   │   │       └── interface/ # TypeScript interfaces
│   │   │           ├── apiResponse.ts
│   │   │           └── login.ts
│   │   └── Services/          # Business services and guards
│   │       ├── auth.guard.ts
│   │       └── user.service.ts
│   ├── index.html
│   ├── main.server.ts         # Server-side rendering entry
│   ├── main.ts               # Application entry point
│   ├── server.ts             # Express server configuration
│   └── styles.css            # Global styles
└── .gitignore
```

## 🎯 Planned Features

- [ ] Advanced mortgage comparison tools
- [ ] Integration with multiple rate providers
- [ ] Document upload and management
- [ ] Pre-approval tracking
- [ ] Loan officer connections
- [ ] Mobile app version

## 🤝 Contributing

This is a personal project, but feedback and suggestions are welcome! Feel free to open an issue if you have ideas for improvements.

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

**Note:** This project is actively under development. Features and functionality may change as development progresses.
