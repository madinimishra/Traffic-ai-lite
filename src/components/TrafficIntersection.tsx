import React, { useEffect, useRef, useState } from 'react';
import { Badge } from './ui/badge';
import { TrafficLightIndicator } from './TrafficLightIndicator';
import { motion } from 'motion/react';
import { Navigation } from 'lucide-react';

interface Vehicle {
  id: number;
  x: number;
  y: number;
  direction: 'north' | 'south' | 'east' | 'west';
  speed: number;
  waitTime: number;
  color: string;
}

interface TrafficLight {
  state: 'red' | 'yellow' | 'green';
  timer: number;
}

interface TrafficIntersectionProps {
  isRunning: boolean;
  speed: number;
  mode: 'fixed' | 'adaptive';
  spawnRate: number;
  onStatsUpdate: (stats: any) => void;
}

export function TrafficIntersection({
  isRunning,
  speed,
  mode,
  spawnRate,
  onStatsUpdate,
}: TrafficIntersectionProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [vehicles, setVehicles] = useState<Vehicle[]>([]);
  const [lights, setLights] = useState<Record<string, TrafficLight>>({
    northSouth: { state: 'green', timer: 30 },
    eastWest: { state: 'red', timer: 30 },
  });
  const [queues, setQueues] = useState({ north: 0, south: 0, east: 0, west: 0 });
  
  const vehicleIdRef = useRef(0);
  const completedVehiclesRef = useRef(0);
  const totalWaitTimeRef = useRef(0);
  const frameRef = useRef(0);

  const CANVAS_WIDTH = 700;
  const CANVAS_HEIGHT = 700;
  const ROAD_WIDTH = 80;
  const INTERSECTION_SIZE = 200;

  // Spawn vehicles
  useEffect(() => {
    if (!isRunning) return;

    const interval = setInterval(() => {
      if (Math.random() < spawnRate) {
        const directions: Array<'north' | 'south' | 'east' | 'west'> = ['north', 'south', 'east', 'west'];
        const direction = directions[Math.floor(Math.random() * directions.length)];
        const colors = ['#3b82f6', '#ef4444', '#10b981', '#f59e0b', '#8b5cf6', '#ec4899'];
        
        let x = 0, y = 0;
        switch (direction) {
          case 'north':
            x = CANVAS_WIDTH / 2 - ROAD_WIDTH / 4;
            y = CANVAS_HEIGHT;
            break;
          case 'south':
            x = CANVAS_WIDTH / 2 + ROAD_WIDTH / 4;
            y = 0;
            break;
          case 'east':
            x = 0;
            y = CANVAS_HEIGHT / 2 - ROAD_WIDTH / 4;
            break;
          case 'west':
            x = CANVAS_WIDTH;
            y = CANVAS_HEIGHT / 2 + ROAD_WIDTH / 4;
            break;
        }

        setVehicles(prev => [...prev, {
          id: vehicleIdRef.current++,
          x,
          y,
          direction,
          speed: 2,
          waitTime: 0,
          color: colors[Math.floor(Math.random() * colors.length)],
        }]);
      }
    }, 1000 / speed);

    return () => clearInterval(interval);
  }, [isRunning, spawnRate, speed]);

  // Update traffic lights
  useEffect(() => {
    if (!isRunning) return;

    const interval = setInterval(() => {
      setLights(prev => {
        const newLights = { ...prev };
        
        if (mode === 'fixed') {
          // Fixed timing mode
          if (prev.northSouth.state === 'green') {
            if (prev.northSouth.timer <= 0) {
              newLights.northSouth = { state: 'yellow', timer: 3 };
            } else {
              newLights.northSouth = { state: 'green', timer: prev.northSouth.timer - 1 };
            }
          } else if (prev.northSouth.state === 'yellow') {
            if (prev.northSouth.timer <= 0) {
              newLights.northSouth = { state: 'red', timer: 30 };
              newLights.eastWest = { state: 'green', timer: 30 };
            } else {
              newLights.northSouth = { state: 'yellow', timer: prev.northSouth.timer - 1 };
            }
          } else {
            if (prev.eastWest.state === 'yellow' && prev.eastWest.timer <= 0) {
              newLights.northSouth = { state: 'green', timer: 30 };
              newLights.eastWest = { state: 'red', timer: 30 };
            } else {
              newLights.northSouth = { state: 'red', timer: prev.northSouth.timer - 1 };
            }
          }

          if (prev.eastWest.state === 'green') {
            if (prev.eastWest.timer <= 0) {
              newLights.eastWest = { state: 'yellow', timer: 3 };
            } else {
              newLights.eastWest = { state: 'green', timer: prev.eastWest.timer - 1 };
            }
          } else if (prev.eastWest.state === 'yellow') {
            newLights.eastWest = { state: 'yellow', timer: prev.eastWest.timer - 1 };
          } else {
            newLights.eastWest = { state: 'red', timer: prev.eastWest.timer - 1 };
          }
        } else {
          // Adaptive mode - RL-inspired
          const nsQueue = queues.north + queues.south;
          const ewQueue = queues.east + queues.west;
          
          if (prev.northSouth.state === 'green') {
            // Extend green if queue is still significant, or switch if other direction is busy
            const shouldSwitch = prev.northSouth.timer <= 0 || (ewQueue > nsQueue + 3 && prev.northSouth.timer < 10);
            if (shouldSwitch) {
              newLights.northSouth = { state: 'yellow', timer: 3 };
            } else {
              // Adaptive green time: 20-45 seconds based on queue
              const maxGreen = Math.min(45, 20 + nsQueue * 3);
              newLights.northSouth = { 
                state: 'green', 
                timer: prev.northSouth.timer > 0 ? prev.northSouth.timer - 1 : maxGreen 
              };
            }
          } else if (prev.northSouth.state === 'yellow') {
            if (prev.northSouth.timer <= 0) {
              newLights.northSouth = { state: 'red', timer: 20 };
              newLights.eastWest = { state: 'green', timer: Math.min(45, 20 + ewQueue * 3) };
            } else {
              newLights.northSouth = { state: 'yellow', timer: prev.northSouth.timer - 1 };
            }
          } else {
            newLights.northSouth = { state: 'red', timer: prev.northSouth.timer - 1 };
          }

          if (prev.eastWest.state === 'green') {
            const shouldSwitch = prev.eastWest.timer <= 0 || (nsQueue > ewQueue + 3 && prev.eastWest.timer < 10);
            if (shouldSwitch) {
              newLights.eastWest = { state: 'yellow', timer: 3 };
            } else {
              const maxGreen = Math.min(45, 20 + ewQueue * 3);
              newLights.eastWest = { 
                state: 'green', 
                timer: prev.eastWest.timer > 0 ? prev.eastWest.timer - 1 : maxGreen 
              };
            }
          } else if (prev.eastWest.state === 'yellow') {
            if (prev.eastWest.timer <= 0) {
              newLights.eastWest = { state: 'red', timer: 20 };
              newLights.northSouth = { state: 'green', timer: Math.min(45, 20 + nsQueue * 3) };
            } else {
              newLights.eastWest = { state: 'yellow', timer: prev.eastWest.timer - 1 };
            }
          } else {
            newLights.eastWest = { state: 'red', timer: prev.eastWest.timer - 1 };
          }
        }

        return newLights;
      });
    }, 1000 / speed);

    return () => clearInterval(interval);
  }, [isRunning, speed, mode, queues]);

  // Update vehicles and canvas
  useEffect(() => {
    if (!isRunning) return;

    const interval = setInterval(() => {
      setVehicles(prev => {
        const updated = prev.map(vehicle => {
          let newX = vehicle.x;
          let newY = vehicle.y;
          let newWaitTime = vehicle.waitTime;
          const centerX = CANVAS_WIDTH / 2;
          const centerY = CANVAS_HEIGHT / 2;
          const stopDistance = (INTERSECTION_SIZE / 2) + 40;

          // Check if vehicle should stop at red light
          let shouldStop = false;
          
          if (vehicle.direction === 'north') {
            const distanceToLight = (centerY - vehicle.y);
            shouldStop = distanceToLight <= stopDistance && distanceToLight > 0 && 
                        (lights.northSouth.state === 'red' || lights.northSouth.state === 'yellow');
          } else if (vehicle.direction === 'south') {
            const distanceToLight = (vehicle.y - centerY);
            shouldStop = distanceToLight <= stopDistance && distanceToLight > 0 && 
                        (lights.northSouth.state === 'red' || lights.northSouth.state === 'yellow');
          } else if (vehicle.direction === 'east') {
            const distanceToLight = (centerX - vehicle.x);
            shouldStop = distanceToLight <= stopDistance && distanceToLight > 0 && 
                        (lights.eastWest.state === 'red' || lights.eastWest.state === 'yellow');
          } else if (vehicle.direction === 'west') {
            const distanceToLight = (vehicle.x - centerX);
            shouldStop = distanceToLight <= stopDistance && distanceToLight > 0 && 
                        (lights.eastWest.state === 'red' || lights.eastWest.state === 'yellow');
          }

          if (shouldStop) {
            newWaitTime += 1 / 60; // Assuming 60 FPS
          } else {
            // Move vehicle
            switch (vehicle.direction) {
              case 'north':
                newY -= vehicle.speed * speed;
                break;
              case 'south':
                newY += vehicle.speed * speed;
                break;
              case 'east':
                newX += vehicle.speed * speed;
                break;
              case 'west':
                newX -= vehicle.speed * speed;
                break;
            }
          }

          return { ...vehicle, x: newX, y: newY, waitTime: newWaitTime };
        });

        // Remove vehicles that have left the canvas
        const filtered = updated.filter(v => {
          const isInBounds = v.x > -50 && v.x < CANVAS_WIDTH + 50 && 
                            v.y > -50 && v.y < CANVAS_HEIGHT + 50;
          if (!isInBounds) {
            completedVehiclesRef.current++;
            totalWaitTimeRef.current += v.waitTime;
          }
          return isInBounds;
        });

        return filtered;
      });

      frameRef.current++;
    }, 1000 / 60);

    return () => clearInterval(interval);
  }, [isRunning, lights, speed]);

  // Update stats and queues
  useEffect(() => {
    const newQueues = { north: 0, south: 0, east: 0, west: 0 };
    
    vehicles.forEach(v => {
      const centerX = CANVAS_WIDTH / 2;
      const centerY = CANVAS_HEIGHT / 2;
      const stopDistance = (INTERSECTION_SIZE / 2) + 40;

      if (v.direction === 'north' && (centerY - v.y) <= stopDistance && (centerY - v.y) > 0) {
        newQueues.north++;
      } else if (v.direction === 'south' && (v.y - centerY) <= stopDistance && (v.y - centerY) > 0) {
        newQueues.south++;
      } else if (v.direction === 'east' && (centerX - v.x) <= stopDistance && (centerX - v.x) > 0) {
        newQueues.east++;
      } else if (v.direction === 'west' && (v.x - centerX) <= stopDistance && (v.x - centerX) > 0) {
        newQueues.west++;
      }
    });

    setQueues(newQueues);

    const avgQueueLength = (newQueues.north + newQueues.south + newQueues.east + newQueues.west) / 4;
    const avgWaitTime = completedVehiclesRef.current > 0 
      ? totalWaitTimeRef.current / completedVehiclesRef.current 
      : 0;
    const throughput = completedVehiclesRef.current / ((frameRef.current / 60) / 60 || 1);

    onStatsUpdate({
      totalVehicles: vehicleIdRef.current,
      completedVehicles: completedVehiclesRef.current,
      avgWaitTime: avgWaitTime,
      avgQueueLength: avgQueueLength,
      throughput: throughput,
    });
  }, [vehicles, onStatsUpdate]);

  // Draw canvas
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Clear canvas
    ctx.fillStyle = '#1e293b';
    ctx.fillRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);

    // Draw grass
    ctx.fillStyle = '#166534';
    ctx.fillRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);

    const centerX = CANVAS_WIDTH / 2;
    const centerY = CANVAS_HEIGHT / 2;

    // Draw roads
    ctx.fillStyle = '#3f3f46';
    // Vertical road
    ctx.fillRect(centerX - INTERSECTION_SIZE / 2, 0, INTERSECTION_SIZE, CANVAS_HEIGHT);
    // Horizontal road
    ctx.fillRect(0, centerY - INTERSECTION_SIZE / 2, CANVAS_WIDTH, INTERSECTION_SIZE);

    // Draw road markings
    ctx.strokeStyle = '#fef08a';
    ctx.lineWidth = 3;
    ctx.setLineDash([20, 15]);
    
    // Vertical center line
    ctx.beginPath();
    ctx.moveTo(centerX, 0);
    ctx.lineTo(centerX, centerY - INTERSECTION_SIZE / 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(centerX, centerY + INTERSECTION_SIZE / 2);
    ctx.lineTo(centerX, CANVAS_HEIGHT);
    ctx.stroke();

    // Horizontal center line
    ctx.beginPath();
    ctx.moveTo(0, centerY);
    ctx.lineTo(centerX - INTERSECTION_SIZE / 2, centerY);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(centerX + INTERSECTION_SIZE / 2, centerY);
    ctx.lineTo(CANVAS_WIDTH, centerY);
    ctx.stroke();

    ctx.setLineDash([]);

    // Draw intersection
    ctx.fillStyle = '#27272a';
    ctx.fillRect(
      centerX - INTERSECTION_SIZE / 2,
      centerY - INTERSECTION_SIZE / 2,
      INTERSECTION_SIZE,
      INTERSECTION_SIZE
    );

    // Draw stop lines
    ctx.strokeStyle = '#fafafa';
    ctx.lineWidth = 4;
    
    // North stop line
    ctx.beginPath();
    ctx.moveTo(centerX - INTERSECTION_SIZE / 2, centerY - INTERSECTION_SIZE / 2 - 2);
    ctx.lineTo(centerX, centerY - INTERSECTION_SIZE / 2 - 2);
    ctx.stroke();

    // South stop line
    ctx.beginPath();
    ctx.moveTo(centerX, centerY + INTERSECTION_SIZE / 2 + 2);
    ctx.lineTo(centerX + INTERSECTION_SIZE / 2, centerY + INTERSECTION_SIZE / 2 + 2);
    ctx.stroke();

    // East stop line
    ctx.beginPath();
    ctx.moveTo(centerX + INTERSECTION_SIZE / 2 + 2, centerY - INTERSECTION_SIZE / 2);
    ctx.lineTo(centerX + INTERSECTION_SIZE / 2 + 2, centerY);
    ctx.stroke();

    // West stop line
    ctx.beginPath();
    ctx.moveTo(centerX - INTERSECTION_SIZE / 2 - 2, centerY);
    ctx.lineTo(centerX - INTERSECTION_SIZE / 2 - 2, centerY + INTERSECTION_SIZE / 2);
    ctx.stroke();

    // Draw vehicles
    vehicles.forEach(vehicle => {
      ctx.fillStyle = vehicle.color;
      ctx.strokeStyle = '#1e293b';
      ctx.lineWidth = 2;
      
      if (vehicle.direction === 'north' || vehicle.direction === 'south') {
        ctx.fillRect(vehicle.x - 12, vehicle.y - 18, 24, 36);
        ctx.strokeRect(vehicle.x - 12, vehicle.y - 18, 24, 36);
      } else {
        ctx.fillRect(vehicle.x - 18, vehicle.y - 12, 36, 24);
        ctx.strokeRect(vehicle.x - 18, vehicle.y - 12, 36, 24);
      }

      // Draw headlights
      ctx.fillStyle = '#fef08a';
      if (vehicle.direction === 'north') {
        ctx.fillRect(vehicle.x - 8, vehicle.y - 18, 4, 6);
        ctx.fillRect(vehicle.x + 4, vehicle.y - 18, 4, 6);
      } else if (vehicle.direction === 'south') {
        ctx.fillRect(vehicle.x - 8, vehicle.y + 12, 4, 6);
        ctx.fillRect(vehicle.x + 4, vehicle.y + 12, 4, 6);
      } else if (vehicle.direction === 'east') {
        ctx.fillRect(vehicle.x + 12, vehicle.y - 8, 6, 4);
        ctx.fillRect(vehicle.x + 12, vehicle.y + 4, 6, 4);
      } else {
        ctx.fillRect(vehicle.x - 18, vehicle.y - 8, 6, 4);
        ctx.fillRect(vehicle.x - 18, vehicle.y + 4, 6, 4);
      }
    });

  }, [vehicles, lights]);

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="p-2 bg-gradient-to-br from-cyan-500 to-blue-500 rounded-lg">
            <Navigation className="w-4 h-4 text-white" />
          </div>
          <h2 className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-400">Intersection Simulation</h2>
        </div>
        <div className="flex gap-2">
          <Badge 
            variant="outline" 
            className={`${
              mode === 'adaptive' 
                ? 'bg-gradient-to-r from-blue-500/20 to-cyan-500/20 border-cyan-500/30 text-cyan-300' 
                : 'bg-slate-800/50 border-slate-600 text-slate-300'
            }`}
          >
            {mode === 'adaptive' ? '🤖 Adaptive' : '⏱️ Fixed'}
          </Badge>
          <Badge variant="outline" className="bg-purple-500/20 border-purple-500/30 text-purple-300">
            🚗 {vehicles.length} vehicles
          </Badge>
        </div>
      </div>

      <motion.div 
        className="relative"
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
      >
        <div className="absolute inset-0 bg-gradient-to-br from-blue-500/20 via-cyan-500/10 to-purple-500/20 rounded-xl blur-xl" />
        <canvas
          ref={canvasRef}
          width={CANVAS_WIDTH}
          height={CANVAS_HEIGHT}
          className="relative w-full border-2 border-cyan-500/30 rounded-xl shadow-2xl shadow-cyan-500/20 bg-slate-900"
        />

        {/* Traffic Light Indicators */}
        <motion.div 
          className="absolute top-4 left-4 space-y-2"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <TrafficLightIndicator 
            direction="North/South" 
            state={lights.northSouth.state}
            timer={lights.northSouth.timer}
            queue={queues.north + queues.south}
          />
        </motion.div>
        <motion.div 
          className="absolute top-4 right-4 space-y-2"
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <TrafficLightIndicator 
            direction="East/West" 
            state={lights.eastWest.state}
            timer={lights.eastWest.timer}
            queue={queues.east + queues.west}
          />
        </motion.div>
      </motion.div>
    </div>
  );
}
