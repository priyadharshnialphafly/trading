import { TrendingUp, TrendingDown } from "lucide-react";

const MarketTicker = () => {
  const marketData = [
    { symbol: "AAPL", price: "172.50", change: "+2.45", isPositive: true },
    { symbol: "GOOG", price: "138.20", change: "-1.80", isPositive: false },
    { symbol: "TSLA", price: "245.01", change: "+8.15", isPositive: true },
    { symbol: "MSFT", price: "384.72", change: "+5.23", isPositive: true },
    { symbol: "AMZN", price: "145.86", change: "-2.14", isPositive: false },
    { symbol: "META", price: "298.58", change: "+4.67", isPositive: true },
    { symbol: "NFLX", price: "425.31", change: "-3.45", isPositive: false },
    { symbol: "NVDA", price: "456.78", change: "+12.34", isPositive: true },
  ];

  // Duplicate the data to create seamless scrolling
  const duplicatedData = [...marketData, ...marketData];

  return (
    <div className="w-full bg-card border-y border-border/50 overflow-hidden">
      <div className="relative h-12">
        <div className="absolute inset-0 flex items-center">
          <div className="market-ticker flex space-x-8 whitespace-nowrap">
            {duplicatedData.map((stock, index) => (
              <div key={`${stock.symbol}-${index}`} className="flex items-center space-x-2 text-sm font-medium">
                <span className="text-foreground font-semibold">{stock.symbol}</span>
                <span className="text-muted-foreground">${stock.price}</span>
                <span 
                  className={`flex items-center space-x-1 ${
                    stock.isPositive ? 'text-trading-green' : 'text-trading-red'
                  }`}
                >
                  {stock.isPositive ? (
                    <TrendingUp size={12} />
                  ) : (
                    <TrendingDown size={12} />
                  )}
                  <span>{stock.change}</span>
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default MarketTicker;