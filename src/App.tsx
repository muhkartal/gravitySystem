import { useState, useEffect } from 'react';
import { GravityVisualization } from './components/GravityVisualization';
import { Button } from './components/ui/button';
import { Slider } from './components/ui/slider';
import { Card } from './components/ui/card';
import { Info, RotateCcw, Maximize2, Minimize2, Plus, Play, Pause, Sparkles, Sun, Moon } from 'lucide-react';
import { Switch } from './components/ui/switch';
import { Label } from './components/ui/label';

interface MassObject {
  x: number;
  y: number;
  z: number;
  vx: number;
  vy: number;
  vz: number;
  mass: number;
  id: number;
}

interface Particle {
  x: number;
  y: number;
  z: number;
  vx: number;
  vy: number;
  vz: number;
  trail: Array<{ x: number; y: number; z: number }>;
}

export default function App() {
  const [showInfo, setShowInfo] = useState(true);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [showTrails, setShowTrails] = useState(true);
  const [simulationSpeed, setSimulationSpeed] = useState(1);
  const [gravitationalConstant, setGravitationalConstant] = useState(1.0);
  const [lockCentralMass, setLockCentralMass] = useState(true);
  const [isDarkMode, setIsDarkMode] = useState(false);
  
  
  const [objects, setObjects] = useState<MassObject[]>([
    { x: 0, y: 0, z: 0, vx: 0, vy: 0, vz: 0, mass: 500.0, id: 1 }, 
    { x: 4, y: 0, z: 0, vx: 0, vy: 0, vz: Math.sqrt(1.0 * 500.0 / 4), mass: 0.05, id: 2 } 
  ]);
  
  const [particles, setParticles] = useState<Particle[]>([]);
  const [nextId, setNextId] = useState(3);

  
  useEffect(() => {
    const handleFullscreenChange = () => {
      setIsFullscreen(!!document.fullscreenElement);
    };

    document.addEventListener('fullscreenchange', handleFullscreenChange);
    return () => {
      document.removeEventListener('fullscreenchange', handleFullscreenChange);
    };
  }, []);

  const toggleFullscreen = async () => {
    try {
      if (!document.fullscreenElement) {
        await document.documentElement.requestFullscreen();
        setIsFullscreen(true);
      } else {
        await document.exitFullscreen();
        setIsFullscreen(false);
      }
    } catch (error) {
      
      console.log('Fullscreen not available');
      setIsFullscreen(false);
    }
  };

  const addObject = () => {
    const angle = Math.random() * Math.PI * 2;
    const distance = 3 + Math.random() * 5;
    const x = Math.cos(angle) * distance;
    const z = Math.sin(angle) * distance;
    
    
    const isGasGiant = Math.random() < 0.3; 
    const mass = isGasGiant ? (2.0 + Math.random() * 3.0) : (0.02 + Math.random() * 0.08);
    
    
    
    
    
    
    const centralMass = Math.max(...objects.map(o => o.mass));
    const v = Math.sqrt(gravitationalConstant * centralMass / distance);
    
    
    
    
    const vx = -Math.sin(angle) * v;
    const vz = Math.cos(angle) * v;
    
    setObjects([...objects, {
      x,
      y: 0,
      z,
      vx,
      vy: 0,
      vz,
      mass,
      id: nextId
    }]);
    setNextId(nextId + 1);
  };

  const addParticles = () => {
    
    const newParticles: Particle[] = [];
    const centralMass = Math.max(...objects.map(o => o.mass));
    
    for (let i = 0; i < 10; i++) {
      const angle = Math.random() * Math.PI * 2;
      const distance = 2 + Math.random() * 4;
      const x = Math.cos(angle) * distance;
      const z = Math.sin(angle) * distance;
      
      
      
      
      const v = Math.sqrt(gravitationalConstant * centralMass / distance) * (0.9 + Math.random() * 0.2);
      const vx = -Math.sin(angle) * v;
      const vz = Math.cos(angle) * v;
      
      newParticles.push({
        x,
        y: (Math.random() - 0.5) * 0.5,
        z,
        vx,
        vy: (Math.random() - 0.5) * 0.1,
        vz,
        trail: []
      });
    }
    setParticles([...particles, ...newParticles]);
  };

  const reset = () => {
    
    setObjects([
      { x: 0, y: 0, z: 0, vx: 0, vy: 0, vz: 0, mass: 500.0, id: 1 }, 
      { x: 4, y: 0, z: 0, vx: 0, vy: 0, vz: Math.sqrt(gravitationalConstant * 500.0 / 4), mass: 0.05, id: 2 } 
    ]);
    setParticles([]);
    setNextId(3);
  };

  const createBinarySystem = () => {
    setLockCentralMass(false); 
    const separation = 4; 
    const mass1 = 10;
    const mass2 = 8;
    const totalMass = mass1 + mass2;
    
    
    
    const r1 = mass2 * separation / totalMass; 
    const r2 = mass1 * separation / totalMass; 
    
    
    
    
    const v1 = Math.sqrt(gravitationalConstant * mass2 * mass2 / (totalMass * separation));
    const v2 = Math.sqrt(gravitationalConstant * mass1 * mass1 / (totalMass * separation));
    
    setObjects([
      { x: -r1, y: 0, z: 0, vx: 0, vy: 0, vz: v1, mass: mass1, id: 1 },
      { x: r2, y: 0, z: 0, vx: 0, vy: 0, vz: -v2, mass: mass2, id: 2 }
    ]);
    setParticles([]);
    setNextId(3);
  };

  const createSolarSystem = () => {
    setLockCentralMass(true); 
    const centralMass = 1000.0; 
    const newObjects: MassObject[] = [
      { x: 0, y: 0, z: 0, vx: 0, vy: 0, vz: 0, mass: centralMass, id: 1 }
    ];
    
    
    
    const planets = [
      { distance: 1.8, mass: 0.02, name: 'inner-rocky' },     
      { distance: 2.7, mass: 0.04, name: 'inner-rocky' },     
      { distance: 3.8, mass: 0.05, name: 'inner-rocky' },     
      { distance: 5.2, mass: 0.03, name: 'inner-rocky' },     
      { distance: 8.5, mass: 4.0, name: 'gas-giant' },        
      { distance: 12.0, mass: 2.5, name: 'gas-giant' },       
    ];
    
    let id = 2;
    planets.forEach((planet, i) => {
      
      const angle = (i * Math.PI * 2 / planets.length) + Math.random() * 0.5;
      const x = Math.cos(angle) * planet.distance;
      const z = Math.sin(angle) * planet.distance;
      
      
      
      const v = Math.sqrt(gravitationalConstant * centralMass / planet.distance);
      const vx = -Math.sin(angle) * v; 
      const vz = Math.cos(angle) * v;
      
      newObjects.push({ 
        x, 
        y: 0, 
        z, 
        vx, 
        vy: 0, 
        vz, 
        mass: planet.mass, 
        id 
      });
      id++;
    });
    
    setObjects(newObjects);
    setParticles([]);
    setNextId(id);
  };

  const createTripleStarSystem = () => {
    setLockCentralMass(false);
    
    
    const mass = 15.0;
    const radius = 4.0; 
    
    
    const angle1 = 0;
    const angle2 = (2 * Math.PI) / 3;
    const angle3 = (4 * Math.PI) / 3;
    
    
    
    const v = Math.sqrt(gravitationalConstant * mass * 3 / radius) / Math.sqrt(3);
    
    setObjects([
      { 
        x: Math.cos(angle1) * radius, 
        y: 0, 
        z: Math.sin(angle1) * radius, 
        vx: -Math.sin(angle1) * v, 
        vy: 0, 
        vz: Math.cos(angle1) * v, 
        mass: mass, 
        id: 1 
      },
      { 
        x: Math.cos(angle2) * radius, 
        y: 0, 
        z: Math.sin(angle2) * radius, 
        vx: -Math.sin(angle2) * v, 
        vy: 0, 
        vz: Math.cos(angle2) * v, 
        mass: mass, 
        id: 2 
      },
      { 
        x: Math.cos(angle3) * radius, 
        y: 0, 
        z: Math.sin(angle3) * radius, 
        vx: -Math.sin(angle3) * v, 
        vy: 0, 
        vz: Math.cos(angle3) * v, 
        mass: mass, 
        id: 3 
      }
    ]);
    setParticles([]);
    setNextId(4);
  };

  const createJupiterMoons = () => {
    setLockCentralMass(true);
    const jupiterMass = 100.0;
    const newObjects: MassObject[] = [
      { x: 0, y: 0, z: 0, vx: 0, vy: 0, vz: 0, mass: jupiterMass, id: 1 }
    ];
    
    
    const moons = [
      { distance: 2.0, mass: 0.15, name: 'Io' },
      { distance: 3.2, mass: 0.12, name: 'Europa' },
      { distance: 5.0, mass: 0.20, name: 'Ganymede' },
      { distance: 7.5, mass: 0.14, name: 'Callisto' }
    ];
    
    let id = 2;
    moons.forEach((moon, i) => {
      const angle = (i * Math.PI * 2 / moons.length);
      const x = Math.cos(angle) * moon.distance;
      const z = Math.sin(angle) * moon.distance;
      const v = Math.sqrt(gravitationalConstant * jupiterMass / moon.distance);
      const vx = -Math.sin(angle) * v;
      const vz = Math.cos(angle) * v;
      
      newObjects.push({ x, y: 0, z, vx, vy: 0, vz, mass: moon.mass, id });
      id++;
    });
    
    setObjects(newObjects);
    setParticles([]);
    setNextId(id);
  };

  const createEarthMoonSystem = () => {
    setLockCentralMass(false);
    const earthMass = 10.0;
    const moonMass = 0.3; 
    const distance = 3.0;
    const totalMass = earthMass + moonMass;
    
    
    const earthDist = moonMass * distance / totalMass;
    const moonDist = earthMass * distance / totalMass;
    
    
    const vEarth = Math.sqrt(gravitationalConstant * moonMass * moonMass / (totalMass * distance));
    const vMoon = Math.sqrt(gravitationalConstant * earthMass * earthMass / (totalMass * distance));
    
    setObjects([
      { x: -earthDist, y: 0, z: 0, vx: 0, vy: 0, vz: vEarth, mass: earthMass, id: 1 },
      { x: moonDist, y: 0, z: 0, vx: 0, vy: 0, vz: -vMoon, mass: moonMass, id: 2 }
    ]);
    setParticles([]);
    setNextId(3);
  };

  return (
    <div className={`w-screen h-screen ${isDarkMode ? 'bg-neutral-950' : 'bg-neutral-50'} relative overflow-hidden`}>
      {}
      <GravityVisualization
        objects={objects}
        particles={particles}
        onObjectsUpdate={setObjects}
        onParticlesUpdate={setParticles}
        simulationSpeed={isPaused ? 0 : simulationSpeed}
        showTrails={showTrails}
        gravitationalConstant={gravitationalConstant}
        lockCentralMass={lockCentralMass}
        isDarkMode={isDarkMode}
      />

      {}
      <div className="absolute top-0 left-0 p-6 pointer-events-none" style={{ zIndex: 10 }}>
        <h1 className={`${isDarkMode ? 'text-white/90' : 'text-neutral-900'} mb-1 text-base`}>Spacetime Curvature & Gravity Simulation</h1>
        <p className={`${isDarkMode ? 'text-white/50' : 'text-neutral-500'} text-sm`}>Real-time N-body gravitational physics engine</p>
      </div>

      {}
      <div className="absolute left-4 top-24 pointer-events-auto max-w-xs" style={{ zIndex: 10 }}>
        <Card className={`${isDarkMode ? 'bg-neutral-900/95 border-neutral-700' : 'bg-white/95 border-neutral-300'} p-2`}>
          <div className="space-y-1.5">
            <div className="space-y-1.5">
              <div className="flex items-center justify-between text-xs">
                <span className={isDarkMode ? 'text-neutral-400' : 'text-neutral-600'}>Trails</span>
                <Switch checked={showTrails} onCheckedChange={setShowTrails} />
              </div>
              
              <div className="flex items-center justify-between text-xs">
                <span className={isDarkMode ? 'text-neutral-400' : 'text-neutral-600'}>Lock Center</span>
                <Switch checked={lockCentralMass} onCheckedChange={setLockCentralMass} />
              </div>
              
              <div>
                <div className="flex items-center justify-between mb-0.5">
                  <span className={`text-xs ${isDarkMode ? 'text-neutral-400' : 'text-neutral-600'}`}>Speed</span>
                  <span className={`text-xs ${isDarkMode ? 'text-neutral-200' : 'text-neutral-900'}`}>{simulationSpeed.toFixed(1)}×</span>
                </div>
                <Slider
                  value={[simulationSpeed]}
                  onValueChange={(v) => setSimulationSpeed(v[0])}
                  min={0.1}
                  max={3}
                  step={0.1}
                />
              </div>
              
              <div>
                <div className="flex items-center justify-between mb-0.5">
                  <span className={`text-xs ${isDarkMode ? 'text-neutral-400' : 'text-neutral-600'}`}>Gravity</span>
                  <span className={`text-xs ${isDarkMode ? 'text-neutral-200' : 'text-neutral-900'}`}>{gravitationalConstant.toFixed(1)}</span>
                </div>
                <Slider
                  value={[gravitationalConstant]}
                  onValueChange={(v) => setGravitationalConstant(v[0])}
                  min={0.1}
                  max={3}
                  step={0.1}
                />
              </div>
            </div>

            <div className={`pt-1.5 border-t ${isDarkMode ? 'border-neutral-700' : 'border-neutral-300'}`}>
              <div className="grid grid-cols-2 gap-1">
                <Button
                  size="sm"
                  onClick={addObject}
                  variant="outline"
                  className={`${isDarkMode ? 'bg-neutral-800 border-neutral-600 text-neutral-200 hover:bg-neutral-700' : 'bg-white border-neutral-300 text-neutral-700 hover:bg-neutral-100'} text-xs h-6`}
                >
                  <Plus className="w-3 h-3 mr-1" />
                  Planet
                </Button>
                <Button
                  size="sm"
                  onClick={addParticles}
                  variant="outline"
                  className={`${isDarkMode ? 'bg-neutral-800 border-neutral-600 text-neutral-200 hover:bg-neutral-700' : 'bg-white border-neutral-300 text-neutral-700 hover:bg-neutral-100'} text-xs h-6`}
                >
                  <Sparkles className="w-3 h-3 mr-1" />
                  Particles
                </Button>
              </div>
            </div>

            <div className={`pt-1.5 border-t ${isDarkMode ? 'border-neutral-700' : 'border-neutral-300'} space-y-0.5`}>
              <div className={`text-xs ${isDarkMode ? 'text-neutral-500' : 'text-neutral-600'} mb-0.5`}>Presets</div>
              <Button
                size="sm"
                onClick={createSolarSystem}
                variant="outline"
                className={`w-full ${isDarkMode ? 'bg-neutral-800 border-neutral-600 text-neutral-200 hover:bg-neutral-700' : 'bg-white border-neutral-300 text-neutral-700 hover:bg-neutral-100'} text-xs h-6`}
              >
                Solar System
              </Button>
              <Button
                size="sm"
                onClick={createBinarySystem}
                variant="outline"
                className={`w-full ${isDarkMode ? 'bg-neutral-800 border-neutral-600 text-neutral-200 hover:bg-neutral-700' : 'bg-white border-neutral-300 text-neutral-700 hover:bg-neutral-100'} text-xs h-6`}
              >
                Binary Stars
              </Button>
              <Button
                size="sm"
                onClick={createTripleStarSystem}
                variant="outline"
                className={`w-full ${isDarkMode ? 'bg-neutral-800 border-neutral-600 text-neutral-200 hover:bg-neutral-700' : 'bg-white border-neutral-300 text-neutral-700 hover:bg-neutral-100'} text-xs h-6`}
              >
                Triple Stars
              </Button>
              <Button
                size="sm"
                onClick={createEarthMoonSystem}
                variant="outline"
                className={`w-full ${isDarkMode ? 'bg-neutral-800 border-neutral-600 text-neutral-200 hover:bg-neutral-700' : 'bg-white border-neutral-300 text-neutral-700 hover:bg-neutral-100'} text-xs h-6`}
              >
                Earth-Moon
              </Button>
              <Button
                size="sm"
                onClick={createJupiterMoons}
                variant="outline"
                className={`w-full ${isDarkMode ? 'bg-neutral-800 border-neutral-600 text-neutral-200 hover:bg-neutral-700' : 'bg-white border-neutral-300 text-neutral-700 hover:bg-neutral-100'} text-xs h-6`}
              >
                Jupiter Moons
              </Button>
            </div>
          </div>
        </Card>

        <div className={`mt-2 text-xs ${isDarkMode ? 'text-neutral-500 bg-neutral-900/80 border-neutral-700' : 'text-neutral-600 bg-white/80 border-neutral-300'} space-y-0.5 border p-2 rounded`}>
          <p>Objects: {objects.length}</p>
          <p>Particles: {particles.length}</p>
        </div>
      </div>

      {}
      <div className="absolute bottom-0 left-0 right-0 pointer-events-none" style={{ zIndex: 10 }}>
        <div className="flex items-end justify-between gap-4 pl-4 pr-4 pb-4">
          {}
          {showInfo && (
            <Card className={`${isDarkMode ? 'bg-neutral-900/95 border-neutral-700' : 'bg-white/95 border-neutral-300'} p-3 pointer-events-auto max-w-sm`}>
              <div className="space-y-2">
                <div className={`flex items-center gap-2 ${isDarkMode ? 'text-neutral-200' : 'text-neutral-900'} mb-2`}>
                  <Info className="w-3.5 h-3.5" />
                  <span className="text-xs">Controls</span>
                </div>
                <div className={`space-y-1 text-xs ${isDarkMode ? 'text-neutral-400' : 'text-neutral-600'}`}>
                  <p><strong className={isDarkMode ? 'text-neutral-300' : 'text-neutral-900'}>Drag</strong> to rotate • <strong className={isDarkMode ? 'text-neutral-300' : 'text-neutral-900'}>Scroll</strong> to zoom</p>
                  <p>Gravity: <strong className={isDarkMode ? 'text-neutral-300' : 'text-neutral-900'}>F = GMm/r²</strong> (Newton's law)</p>
                  <p>Orbit speed: <strong className={isDarkMode ? 'text-neutral-300' : 'text-neutral-900'}>v = √(GM/r)</strong> (Kepler)</p>
                  <p className={`${isDarkMode ? 'text-neutral-500' : 'text-neutral-500'} text-[10px] mt-1`}>Try the Solar System preset to see realistic mass ratios and orbital periods!</p>
                </div>
              </div>
            </Card>
          )}

          {/* Action Buttons */}
          <div className="flex gap-1.5 pointer-events-auto">
            <Button
              variant="outline"
              size="icon"
              onClick={() => setIsDarkMode(!isDarkMode)}
              className={`${isDarkMode ? 'bg-neutral-800 border-neutral-600 text-neutral-200 hover:bg-neutral-700' : 'bg-white border-neutral-300 text-neutral-700 hover:bg-neutral-100'} h-8 w-8`}
            >
              {isDarkMode ? <Sun className="w-3.5 h-3.5" /> : <Moon className="w-3.5 h-3.5" />}
            </Button>
            <Button
              variant="outline"
              size="icon"
              onClick={() => setIsPaused(!isPaused)}
              className={`${isDarkMode ? 'bg-neutral-800 border-neutral-600 text-neutral-200 hover:bg-neutral-700' : 'bg-white border-neutral-300 text-neutral-700 hover:bg-neutral-100'} h-8 w-8`}
            >
              {isPaused ? <Play className="w-3.5 h-3.5" /> : <Pause className="w-3.5 h-3.5" />}
            </Button>
            <Button
              variant="outline"
              size="icon"
              onClick={reset}
              className={`${isDarkMode ? 'bg-neutral-800 border-neutral-600 text-neutral-200 hover:bg-neutral-700' : 'bg-white border-neutral-300 text-neutral-700 hover:bg-neutral-100'} h-8 w-8`}
            >
              <RotateCcw className="w-3.5 h-3.5" />
            </Button>
            <Button
              variant="outline"
              size="icon"
              onClick={() => setShowInfo(!showInfo)}
              className={`${isDarkMode ? 'bg-neutral-800 border-neutral-600 text-neutral-200 hover:bg-neutral-700' : 'bg-white border-neutral-300 text-neutral-700 hover:bg-neutral-100'} h-8 w-8`}
            >
              <Info className="w-3.5 h-3.5" />
            </Button>
            <Button
              variant="outline"
              size="icon"
              onClick={toggleFullscreen}
              className={`${isDarkMode ? 'bg-neutral-800 border-neutral-600 text-neutral-200 hover:bg-neutral-700' : 'bg-white border-neutral-300 text-neutral-700 hover:bg-neutral-100'} h-8 w-8`}
            >
              {isFullscreen ? <Minimize2 className="w-3.5 h-3.5" /> : <Maximize2 className="w-3.5 h-3.5" />}
            </Button>
          </div>
        </div>
      </div>

    </div>
  );
}
