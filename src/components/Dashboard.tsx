import { Card } from "@/components/ui/card";
import { TrendingUp, TrendingDown, BarChart3, DollarSign } from "lucide-react";

const Dashboard = () => {
  const portfolioData = [
    { symbol: "AAPL", shares: 150, avgPrice: 168.50, currentPrice: 172.50, change: 2.37 },
    { symbol: "MSFT", shares: 75, avgPrice: 380.20, currentPrice: 384.72, change: 1.19 },
    { symbol: "GOOGL", shares: 45, avgPrice: 142.10, currentPrice: 138.20, change: -2.75 },
    { symbol: "TSLA", shares: 25, avgPrice: 235.80, currentPrice: 245.01, change: 3.91 },
    { symbol: "NVDA", shares: 30, avgPrice: 445.60, currentPrice: 456.78, change: 2.51 }
  ];

  const totalValue = portfolioData.reduce((sum, stock) => sum + (stock.shares * stock.currentPrice), 0);
  const totalChange = portfolioData.reduce((sum, stock) => sum + ((stock.currentPrice - stock.avgPrice) * stock.shares), 0);
  const totalChangePercent = (totalChange / (totalValue - totalChange)) * 100;

  return (
    <section id="dashboard" className="py-20 bg-card/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Student <span className="bg-gradient-primary bg-clip-text text-transparent">Dashboard</span> Preview
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Track your portfolio performance and trading progress with our advanced analytics dashboard
          </p>
        </div>

        {/* Portfolio Overview Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          <Card className="trading-card p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground mb-1">Total Portfolio Value</p>
                <p className="text-2xl font-bold text-foreground">
                  ${totalValue.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                </p>
              </div>
              <div className="p-3 bg-primary/10 rounded-full">
                <DollarSign className="text-primary" size={24} />
              </div>
            </div>
          </Card>

          <Card className="trading-card p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground mb-1">Total P&L</p>
                <p className={`text-2xl font-bold ${totalChange >= 0 ? 'text-trading-green' : 'text-trading-red'}`}>
                  ${totalChange >= 0 ? '+' : ''}
                  {totalChange.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                </p>
              </div>
              <div className="p-3 bg-primary/10 rounded-full">
                <BarChart3 className="text-primary" size={24} />
              </div>
            </div>
          </Card>

          <Card className="trading-card p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground mb-1">Total Return</p>
                <p className={`text-2xl font-bold flex items-center ${totalChangePercent >= 0 ? 'text-trading-green' : 'text-trading-red'}`}>
                  {totalChangePercent >= 0 ? <TrendingUp size={20} className="mr-1" /> : <TrendingDown size={20} className="mr-1" />}
                  {totalChangePercent >= 0 ? '+' : ''}
                  {totalChangePercent.toFixed(2)}%
                </p>
              </div>
              <div className="p-3 bg-primary/10 rounded-full">
                {totalChangePercent >= 0 ? (
                  <TrendingUp className="text-trading-green" size={24} />
                ) : (
                  <TrendingDown className="text-trading-red" size={24} />
                )}
              </div>
            </div>
          </Card>
        </div>

        {/* Portfolio Table */}
        <Card className="trading-card overflow-hidden">
          <div className="p-6 border-b border-border/50">
            <h3 className="text-xl font-semibold">Your Portfolio</h3>
            <p className="text-muted-foreground">Track your holdings and performance</p>
          </div>
          
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-secondary/30">
                <tr>
                  <th className="text-left p-4 font-semibold text-sm">Symbol</th>
                  <th className="text-right p-4 font-semibold text-sm">Shares</th>
                  <th className="text-right p-4 font-semibold text-sm">Avg Price</th>
                  <th className="text-right p-4 font-semibold text-sm">Current Price</th>
                  <th className="text-right p-4 font-semibold text-sm">Day's Change</th>
                  <th className="text-right p-4 font-semibold text-sm">Market Value</th>
                </tr>
              </thead>
              <tbody>
                {portfolioData.map((stock) => {
                  const marketValue = stock.shares * stock.currentPrice;
                  const totalReturn = (stock.currentPrice - stock.avgPrice) * stock.shares;
                  
                  return (
                    <tr key={stock.symbol} className="border-b border-border/50 hover:bg-secondary/20 transition-colors">
                      <td className="p-4">
                        <div className="font-semibold text-foreground">{stock.symbol}</div>
                      </td>
                      <td className="text-right p-4 text-muted-foreground">{stock.shares}</td>
                      <td className="text-right p-4 text-muted-foreground">
                        ${stock.avgPrice.toFixed(2)}
                      </td>
                      <td className="text-right p-4 font-medium">
                        ${stock.currentPrice.toFixed(2)}
                      </td>
                      <td className={`text-right p-4 font-medium flex items-center justify-end ${stock.change >= 0 ? 'text-trading-green' : 'text-trading-red'}`}>
                        {stock.change >= 0 ? (
                          <TrendingUp size={16} className="mr-1" />
                        ) : (
                          <TrendingDown size={16} className="mr-1" />
                        )}
                        {stock.change >= 0 ? '+' : ''}{stock.change.toFixed(2)}%
                      </td>
                      <td className="text-right p-4 font-semibold">
                        <div>${marketValue.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</div>
                        <div className={`text-xs ${totalReturn >= 0 ? 'text-trading-green' : 'text-trading-red'}`}>
                          {totalReturn >= 0 ? '+' : ''}${totalReturn.toFixed(0)}
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </Card>
      </div>
    </section>
  );
};

export default Dashboard;