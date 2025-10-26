import { useState } from 'react';
import { Map, Layers3 } from 'lucide-react';
import { Button } from '@/components/ui/button';

const MapView = () => {
  const [viewMode, setViewMode] = useState<'2d' | '3d'>('2d');

  return (
    <div className="relative h-full bg-muted rounded-lg overflow-hidden border border-border">
      {/* Map Controls */}
      <div className="absolute top-4 left-4 z-10 flex gap-2">
        <Button
          variant={viewMode === '3d' ? 'default' : 'secondary'}
          size="sm"
          onClick={() => setViewMode('3d')}
          className="gap-2"
        >
          <Layers3 className="w-4 h-4" />
          3D
        </Button>
        <Button
          variant={viewMode === '2d' ? 'default' : 'secondary'}
          size="sm"
          onClick={() => setViewMode('2d')}
          className="gap-2"
        >
          <Map className="w-4 h-4" />
          MAPA
        </Button>
      </div>

      {/* Map Content - Placeholder with grid pattern */}
      <div className="w-full h-full bg-gradient-to-br from-muted to-background relative">
        {/* Grid pattern overlay */}
        <div className="absolute inset-0 opacity-20"
          style={{
            backgroundImage: `
              linear-gradient(to right, hsl(var(--border)) 1px, transparent 1px),
              linear-gradient(to bottom, hsl(var(--border)) 1px, transparent 1px)
            `,
            backgroundSize: '40px 40px'
          }}
        />
        
        {/* Boat marker indicator */}
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
          <div className="w-16 h-16 bg-primary/20 rounded-full animate-pulse flex items-center justify-center">
            <div className="w-8 h-8 bg-primary rounded-full shadow-[0_0_20px_rgba(59,130,246,0.5)]"></div>
          </div>
        </div>

        {/* Location text */}
        <div className="absolute top-1/3 left-1/4 text-foreground/70 text-sm font-medium">
          Iquito
        </div>
      </div>
    </div>
  );
};

export default MapView;
