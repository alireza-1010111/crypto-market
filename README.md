# CryptoMarket

A modern cryptocurrency market tracking application built with React and powered by the CoinGecko API.

CryptoMarket aims to provide an intuitive interface for exploring cryptocurrency market data, searching for coins, viewing detailed information, and analyzing historical price movements through interactive charts.

> **Project Status:** In Development

## Features

The following features are planned for this project:

- Cryptocurrency market overview
- Search cryptocurrencies by name or symbol
- Paginated cryptocurrency listings
- Detailed information for individual cryptocurrencies
- Interactive historical price charts
- Currency and chart time-range selection
- Responsive user interface
- Loading and error states

## Tech Stack

| Technology | Purpose |
|---|---|
| React | Building the user interface |
| Vite | Development server and build tool |
| JavaScript | Application logic |
| Axios | HTTP requests and API communication |
| React Router | Client-side routing |
| Recharts | Data visualization and charts |
| React Icons | Icon library |
| CoinGecko API | Cryptocurrency market data |

## Getting Started

Follow these steps to run the project locally.

### Prerequisites

- [Node.js](https://nodejs.org/)
- npm
- A CoinGecko API key

### Installation

1. Clone the repository:

   ```bash
   git clone https://github.com/alireza-1010111/crypto-market.git
   ```

2. Navigate to the project directory:

   ```bash
   cd crypto-market
   ```

3. Install dependencies:

   ```bash
   npm install
   ```

4. Create a `.env` file in the project root and add your CoinGecko API key:

   ```env
   VITE_COINGECKO_API_KEY=YOUR_API_KEY_HERE
   ```

5. Start the development server:

   ```bash
   npm run dev
   ```

### Available Scripts

| Command | Description |
|---|---|
| `npm run dev` | Starts the development server |
| `npm run build` | Builds the application for production |
| `npm run preview` | Previews the production build |
| `npm run lint` | Runs ESLint checks |

## Environment Variables

The project uses environment variables to configure API access.

| Variable | Description |
|---|---|
| `VITE_COINGECKO_API_KEY` | CoinGecko Demo API key |

The `.env` file is excluded from Git to prevent accidental commits of local environment configuration.

Use `.env.example` as a reference when setting up the project.

**Security Note:** Vite exposes variables prefixed with `VITE_` to client-side code. Therefore, these variables should not contain private secrets. For production applications requiring confidential API credentials, use a backend proxy.

## Project Structure

```text
crypto-market/
├── public/
│   └── CryptoMarket Bitcoin Growth Logo.png
├── src/
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── .env.example
├── .gitignore
├── eslint.config.js
├── index.html
├── package.json
├── package-lock.json
├── vite.config.js
└── README.md
```

*The project structure will evolve as new features and components are implemented.*

## Data Source

Cryptocurrency market data is provided by the [CoinGecko API](https://www.coingecko.com/en/api).

## Roadmap

- [x] Initialize the React and Vite project
- [x] Configure the development environment
- [ ] Integrate the CoinGecko API
- [ ] Build the cryptocurrency market overview
- [ ] Implement search and pagination
- [ ] Develop cryptocurrency detail pages
- [ ] Add interactive price charts
- [ ] Improve responsive design and user experience

---

**Note:** CryptoMarket is an educational and portfolio project. It is not a cryptocurrency exchange or financial advisory service.