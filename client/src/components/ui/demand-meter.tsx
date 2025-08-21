interface DemandMeterProps {
  demand: number; // 1-10
  size?: 'sm' | 'md' | 'lg';
}

export default function DemandMeter({ demand, size = 'md' }: DemandMeterProps) {
  const getBarHeight = () => {
    switch (size) {
      case 'sm': return 'h-1';
      case 'lg': return 'h-3';
      default: return 'h-2';
    }
  };

  const getColor = (index: number) => {
    if (index < demand) {
      if (demand <= 3) return 'bg-gaming-red';
      if (demand <= 6) return 'bg-gaming-orange';
      if (demand <= 8) return 'bg-gaming-blue';
      return 'bg-gaming-green';
    }
    return 'bg-dark-600';
  };

  return (
    <div className="flex space-x-1" data-testid="demand-meter">
      {Array.from({ length: 10 }, (_, index) => (
        <div
          key={index}
          className={`flex-1 ${getBarHeight()} ${getColor(index)} rounded-full transition-colors`}
          data-testid={`demand-bar-${index}`}
        />
      ))}
    </div>
  );
}
