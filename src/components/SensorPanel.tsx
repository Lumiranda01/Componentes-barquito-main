import { Droplet, Zap, Thermometer } from 'lucide-react';
import SensorChart from './SensorChart';
import { Card } from '@/components/ui/card';

const sensors = [
  { name: 'Humedad', icon: Droplet, value: '89.2', unit: '%' },
  { name: 'Corriente', icon: Zap, value: '2.4', unit: 'A' },
  { name: 'Temperatura', icon: Thermometer, value: '24.5', unit: '°C' },
];

const metrics = [
  { label: 'Parameter', value: '931,4', unit: 'hPa' },
  { label: 'Air pressure', value: '931,4', unit: 'hPa' },
  { label: 'Air humidity', value: '89,2', unit: '%' },
];

const SensorPanel = () => {
  return (
    <div className="h-full flex flex-col overflow-hidden">
      <h2 className="text-xl font-bold mb-3 flex-shrink-0">Datos Sensores</h2>
      
      <div className="flex-1 overflow-y-auto space-y-4 pr-2">
        {/* Sensor List */}
        <div className="space-y-2">
          {sensors.map((sensor) => (
            <div
              key={sensor.name}
              className="flex items-center gap-3 p-3 bg-card rounded-lg border border-border hover:border-primary/50 transition-colors"
            >
              <div className="p-2 bg-primary/10 rounded">
                <sensor.icon className="w-5 h-5 text-primary" />
              </div>
              <span className="text-sm font-medium">{sensor.name}</span>
              <span className="ml-auto text-lg font-semibold">
                {sensor.value}{sensor.unit}
              </span>
            </div>
          ))}
        </div>

        {/* Chart */}
        <Card className="p-4 bg-card border-border">
          <SensorChart />
        </Card>

        {/* Metrics */}
        <div className="grid grid-cols-3 gap-3">
          {metrics.map((metric) => (
            <Card key={metric.label} className="p-3 bg-card border-border">
              <p className="text-xs text-muted-foreground mb-1">{metric.label}</p>
              <p className="text-lg font-bold">
                {metric.value}
                <span className="text-xs text-muted-foreground ml-1">{metric.unit}</span>
              </p>
            </Card>
          ))}
        </div>

        {/* Logs */}
        <Card className="p-4 bg-card border-border">
          <div className="flex items-start gap-2 mb-2">
            <div className="w-2 h-2 rounded-full bg-primary mt-1.5"></div>
            <h3 className="font-semibold">Logs</h3>
          </div>
          <div className="space-y-2 text-sm text-muted-foreground">
            <div className="flex justify-between">
              <span>Body text</span>
              <span>at 14.40</span>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default SensorPanel;
