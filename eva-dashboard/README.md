# EVA Coin Transparency Dashboard

A comprehensive, real-time dashboard for tracking EVA token liquidity pools across Uniswap and PancakeSwap platforms. Built with Next.js, TypeScript, and Tailwind CSS featuring a dark theme with orange accents.

## Features

### 🏠 Main Dashboard
- **Real-time KPIs**: Total liquidity, 24h volume, fees, and average APR
- **Pool Overview**: Visual cards for all 7 liquidity pools
- **Platform Distribution**: Breakdown of liquidity across different DEXs
- **Auto-refresh**: Data updates every 5 minutes

### 📊 Pool Analytics
- **Individual Pool Pages**: Detailed views for each liquidity pool
- **Interactive Charts**: Price, volume, and liquidity charts with multiple timeframes
- **Pool Information**: Contract addresses, platform details, and performance metrics
- **External Links**: Direct links to Arbiscan for contract verification

### 📈 Analytics & Trends
- **Comprehensive Analytics**: Platform performance and top-performing pools
- **Market Trends**: Price movements, volume trends, and liquidity patterns
- **Key Insights**: Market signals and trend analysis
- **Historical Data**: Interactive charts with customizable timeframes

### 🎨 Design & UX
- **Dark Theme**: Professional dark interface with orange accents
- **Responsive Design**: Optimized for desktop, tablet, and mobile
- **Interactive Elements**: Hover effects, smooth transitions, and loading states
- **Clean UI**: Modern, minimal design with excellent readability

## Tracked Pools

The dashboard monitors 7 EVA liquidity pools:

1. **Uniswap V3** - EVA/wBTC ($9.8M liquidity)
2. **PancakeSwap V3** - EVA/wBTC ($5.3M liquidity)
3. **Uniswap V3** - EVA/wBTC ($4.8M liquidity)
4. **PancakeSwap V3** - EVA/wBTC ($2.4M liquidity)
5. **PancakeSwap V3** - EVA/USDT ($991K liquidity)
6. **Uniswap V3** - EVA/ETH ($711K liquidity)
7. **Uniswap V4** - EVA/wBTC ($3.6M liquidity)

## Technology Stack

- **Framework**: Next.js 15 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Charts**: Chart.js with react-chartjs-2
- **Icons**: Lucide React
- **API**: DexScreener API integration
- **Deployment**: Vercel-ready

## Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd eva-dashboard
```

2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

### Building for Production

```bash
npm run build
npm start
```

## API Integration

The dashboard integrates with:
- **DexScreener API**: For real-time pool data and metrics
- **Custom API Routes**: Built-in Next.js API routes for data fetching
- **Automatic Refresh**: Data updates every 5 minutes

## Features in Detail

### Real-time Data
- Pool liquidity and volume tracking
- Price movement monitoring
- Fee collection analytics
- APR calculations

### Interactive Charts
- **Price Charts**: Line charts with volume overlay
- **Liquidity Charts**: Bar and line charts for different metrics
- **Timeframe Selection**: 1h, 4h, 1d, 1w options
- **Hover Tooltips**: Detailed information on data points

### Responsive Design
- Mobile-first approach
- Adaptive layouts for all screen sizes
- Touch-friendly interactions
- Optimized performance

## Customization

### Theme Colors
The dashboard uses a custom color palette defined in `tailwind.config.js`:
- **Primary Orange**: Various shades for accents and highlights
- **Dark Theme**: Professional dark background with proper contrast
- **Custom Utilities**: Glass effects and gradients

### Adding New Pools
To add new pools, update the `POOLS` array in `src/lib/pools.ts` with:
- Pool contract address
- Platform information
- Token pair details
- Initial liquidity values

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is licensed under the MIT License.

## Support

For support or questions, please open an issue in the repository or contact the development team.

---

**Built with ❤️ for the EVA community**