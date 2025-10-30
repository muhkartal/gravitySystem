import { useEffect, useRef } from 'react';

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

interface Props {
  objects: MassObject[];
  particles: Particle[];
  onObjectsUpdate: (objects: MassObject[]) => void;
  onParticlesUpdate: (particles: Particle[]) => void;
  simulationSpeed: number;
  showTrails: boolean;
  gravitationalConstant: number;
  lockCentralMass: boolean;
  isDarkMode: boolean;
}

export function GravityVisualization({
  objects,
  particles,
  onObjectsUpdate,
  onParticlesUpdate,
  simulationSpeed,
  showTrails,
  gravitationalConstant,
  lockCentralMass,
  isDarkMode
}: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animationFrameRef = useRef<number>();
  const mouseRef = useRef({ x: 0, y: 0, isDragging: false, lastX: 0, lastY: 0 });
  const cameraRef = useRef({ rotationX: 0.5, rotationY: 0, distance: 22 });
  const frameCountRef = useRef(0);
  const lastUpdateRef = useRef(Date.now());
  
  
  const objectsRef = useRef(objects);
  const particlesRef = useRef(particles);
  
  
  useEffect(() => {
    objectsRef.current = objects;
  }, [objects]);
  
  useEffect(() => {
    particlesRef.current = particles;
  }, [particles]);

  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  useEffect(() => {
    let animationId: number;
    
    const updatePhysics = () => {
      const now = Date.now();
      const deltaTime = (now - lastUpdateRef.current) / 1000; 
      lastUpdateRef.current = now;
      
      const dt = Math.min(deltaTime, 0.033) * simulationSpeed; 
      const G = gravitationalConstant;
      const substeps = 4; 
      const subDt = dt / substeps;
      
      
      
      const softening = 0.05;
      const softeningSq = softening * softening;

      const currentObjects = [...objectsRef.current];
      const currentParticles = [...particlesRef.current];

      for (let step = 0; step < substeps; step++) {
        
        currentObjects.forEach((obj, i) => {
          
          if (lockCentralMass && i === 0) {
            
            obj.vx = 0;
            obj.vy = 0;
            obj.vz = 0;
            obj.x = 0;
            obj.y = 0;
            obj.z = 0;
            return;
          }
          
          let ax = 0, ay = 0, az = 0;
          
          currentObjects.forEach((other, j) => {
            if (i !== j) {
              
              const dx = other.x - obj.x;
              const dy = other.y - obj.y;
              const dz = other.z - obj.z;
              
              
              
              
              
              
              
              
              
              
              
              const distSq = dx * dx + dy * dy + dz * dz;
              const softenedDistSq = distSq + softeningSq;
              const dist = Math.sqrt(softenedDistSq);
              const distCubed = dist * softenedDistSq; 
              
              
              
              const forceMag = (G * other.mass) / distCubed;
              ax += forceMag * dx;
              ay += forceMag * dy;
              az += forceMag * dz;
            }
          });
          
          
          obj.vx += ax * subDt;
          obj.vy += ay * subDt;
          obj.vz += az * subDt;
          
          
          obj.x += obj.vx * subDt;
          obj.y += obj.vy * subDt;
          obj.z += obj.vz * subDt;
        });

        
        currentParticles.forEach(particle => {
          let ax = 0, ay = 0, az = 0;
          
          currentObjects.forEach(obj => {
            const dx = obj.x - particle.x;
            const dy = obj.y - particle.y;
            const dz = obj.z - particle.z;
            
            
            const distSq = dx * dx + dy * dy + dz * dz;
            const softenedDistSq = distSq + softeningSq;
            const dist = Math.sqrt(softenedDistSq);
            const distCubed = dist * softenedDistSq;
            
            const forceMag = (G * obj.mass) / distCubed;
            ax += forceMag * dx;
            ay += forceMag * dy;
            az += forceMag * dz;
          });
          
          particle.vx += ax * subDt;
          particle.vy += ay * subDt;
          particle.vz += az * subDt;
          
          particle.x += particle.vx * subDt;
          particle.y += particle.vy * subDt;
          particle.z += particle.vz * subDt;
        });
        
        
        for (let i = 0; i < currentObjects.length; i++) {
          for (let j = i + 1; j < currentObjects.length; j++) {
            const obj1 = currentObjects[i];
            const obj2 = currentObjects[j];
            const dx = obj2.x - obj1.x;
            const dy = obj2.y - obj1.y;
            const dz = obj2.z - obj1.z;
            const dist = Math.sqrt(dx * dx + dy * dy + dz * dz);
            
            
            const radius1 = Math.pow(obj1.mass, 0.33) * 0.2;
            const radius2 = Math.pow(obj2.mass, 0.33) * 0.2;
            const minDist = radius1 + radius2;
            
            if (dist < minDist) {
              
              const totalMass = obj1.mass + obj2.mass;
              
              
              obj1.x = (obj1.x * obj1.mass + obj2.x * obj2.mass) / totalMass;
              obj1.y = (obj1.y * obj1.mass + obj2.y * obj2.mass) / totalMass;
              obj1.z = (obj1.z * obj1.mass + obj2.z * obj2.mass) / totalMass;
              
              
              obj1.vx = (obj1.vx * obj1.mass + obj2.vx * obj2.mass) / totalMass;
              obj1.vy = (obj1.vy * obj1.mass + obj2.vy * obj2.mass) / totalMass;
              obj1.vz = (obj1.vz * obj1.mass + obj2.vz * obj2.mass) / totalMass;
              
              obj1.mass = totalMass;
              currentObjects.splice(j, 1);
              j--;
            }
          }
        }
      }

      
      if (showTrails && frameCountRef.current % 2 === 0) {
        currentParticles.forEach(particle => {
          particle.trail = [
            ...particle.trail.slice(-80),
            { x: particle.x, y: particle.y, z: particle.z }
          ];
        });
      }

      frameCountRef.current++;
      
      
      objectsRef.current = currentObjects;
      particlesRef.current = currentParticles;
      onObjectsUpdate(currentObjects);
      onParticlesUpdate(currentParticles);
      
      animationId = requestAnimationFrame(updatePhysics);
    };
    
    animationId = requestAnimationFrame(updatePhysics);
    
    return () => {
      if (animationId) {
        cancelAnimationFrame(animationId);
      }
    };
  }, [simulationSpeed, gravitationalConstant, showTrails, lockCentralMass, onObjectsUpdate, onParticlesUpdate]);

  
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const gl = canvas.getContext('webgl');
    if (!gl) {
      console.error('WebGL not supported');
      return;
    }

    
    const vertexShaderSource = `
      attribute vec3 aPosition;
      uniform mat4 uModelViewMatrix;
      uniform mat4 uProjectionMatrix;
      uniform vec3 uMassPositions[10];
      uniform float uMasses[10];
      uniform int uObjectCount;
      uniform float uTime;
      
      varying vec3 vPosition;
      varying float vDisplacement;
      
      float calculateDisplacement(vec3 pos) {
        float totalDisplacement = 0.0;
        for(int i = 0; i < 10; i++) {
          if(i >= uObjectCount) break;
          vec3 diff = pos - uMassPositions[i];
          float dist = length(diff);
          if(dist > 0.1) {
            
            
            float effectiveMass = sqrt(uMasses[i]) * 1.5;
            
            
            
            float distSq = dist * dist;
            float curvature = effectiveMass / (distSq + 0.8);
            
            float falloff = exp(-dist * 0.25) * exp(-distSq * 0.03);
            
            float displacement = curvature * falloff;
            displacement = displacement / (1.0 + displacement * 0.15); // Gentler compression for deeper wells
            
            totalDisplacement += displacement;
          }
        }
        return -totalDisplacement * 0.55;
      }
      
      float calculateWave(vec3 pos) {
        float wave1 = sin(pos.x * 1.0 + uTime * 2.5) * 0.8;
        float wave2 = sin(pos.z * 0.9 + uTime * 2.0) * 0.7;
        float wave3 = sin(length(pos.xz) * 0.6 - uTime * 1.8) * 0.6;
        float wave4 = cos(pos.x * 0.5 - pos.z * 0.5 + uTime * 2.2) * 0.5;
        float wave5 = sin(pos.x * 0.3 + pos.z * 0.4 + uTime * 1.5) * 0.4;
        return wave1 + wave2 + wave3 + wave4 + wave5;
      }
      
      void main() {
        vec3 displacedPos = aPosition;
        
        displacedPos.y += calculateWave(aPosition);
        
        float gravityDisplacement = calculateDisplacement(aPosition);
        displacedPos.y += gravityDisplacement;
        
        vPosition = displacedPos;
        vDisplacement = gravityDisplacement;
        
        gl_Position = uProjectionMatrix * uModelViewMatrix * vec4(displacedPos, 1.0);
      }
    `;

    
    const fragmentShaderSource = `
      precision mediump float;
      varying vec3 vPosition;
      varying float vDisplacement;
      uniform int uRenderMode; // 0 = grid, 1 = sphere, 2 = particle, 3 = trail
      uniform bool uIsDarkMode;
      
      void main() {
        if (uRenderMode == 1) {
          vec3 color = uIsDarkMode ? vec3(0.85) : vec3(0.2);
          gl_FragColor = vec4(color, 1.0);
        } else if (uRenderMode == 2) {
          vec3 color = uIsDarkMode ? vec3(0.7) : vec3(0.35);
          gl_FragColor = vec4(color, 0.95);
        } else if (uRenderMode == 3) {
          vec3 color = uIsDarkMode ? vec3(0.5) : vec3(0.45);
          gl_FragColor = vec4(color, 0.4);
        } else {
          float distFromCenter = length(vPosition.xz);
          float maxDist = 15.0;
          float edgeFade = smoothstep(maxDist, maxDist * 0.7, distFromCenter);
          
          float lineWidth = 0.015;
          float blurAmount = 0.025;
          float gridFreq = 4.0;
          float gridX = abs(fract(vPosition.x * gridFreq) - 0.5);
          float gridZ = abs(fract(vPosition.z * gridFreq) - 0.5);
          float gridLine = min(gridX, gridZ);
          float grid = smoothstep(lineWidth, lineWidth + blurAmount, gridLine);
          
          vec3 baseColor = uIsDarkMode ? vec3(0.1) : vec3(0.98);
          vec3 lineColor = uIsDarkMode ? vec3(0.6) : vec3(0.3);
          
          vec3 color = mix(lineColor, baseColor, grid);
          
          float alpha = edgeFade * (uIsDarkMode ? 0.75 : 0.85);
          gl_FragColor = vec4(color, alpha);
        }
      }
    `;

    function createShader(gl: WebGLRenderingContext, type: number, source: string) {
      const shader = gl.createShader(type);
      if (!shader) return null;
      gl.shaderSource(shader, source);
      gl.compileShader(shader);
      if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
        console.error('Shader compile error:', gl.getShaderInfoLog(shader));
        gl.deleteShader(shader);
        return null;
      }
      return shader;
    }

    const vertexShader = createShader(gl, gl.VERTEX_SHADER, vertexShaderSource);
    const fragmentShader = createShader(gl, gl.FRAGMENT_SHADER, fragmentShaderSource);
    
    if (!vertexShader || !fragmentShader) return;

    const program = gl.createProgram();
    if (!program) return;
    
    gl.attachShader(program, vertexShader);
    gl.attachShader(program, fragmentShader);
    gl.linkProgram(program);

    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      console.error('Program link error:', gl.getProgramInfoLog(program));
      return;
    }

    gl.useProgram(program);

    
    const gridSize = 30;
    const gridResolution = 120;
    const vertices: number[] = [];
    const indices: number[] = [];

    for (let i = 0; i < gridResolution; i++) {
      for (let j = 0; j < gridResolution; j++) {
        const x = (i / (gridResolution - 1) - 0.5) * gridSize;
        const z = (j / (gridResolution - 1) - 0.5) * gridSize;
        vertices.push(x, 0, z);
      }
    }

    for (let i = 0; i < gridResolution - 1; i++) {
      for (let j = 0; j < gridResolution - 1; j++) {
        const idx = i * gridResolution + j;
        indices.push(idx, idx + 1);
        indices.push(idx, idx + gridResolution);
      }
    }

    const vertexBuffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, vertexBuffer);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(vertices), gl.STATIC_DRAW);

    const indexBuffer = gl.createBuffer();
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, indexBuffer);
    gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, new Uint16Array(indices), gl.STATIC_DRAW);

    const aPosition = gl.getAttribLocation(program, 'aPosition');
    gl.enableVertexAttribArray(aPosition);
    gl.vertexAttribPointer(aPosition, 3, gl.FLOAT, false, 0, 0);

    
    function perspective(fov: number, aspect: number, near: number, far: number): number[] {
      const f = 1.0 / Math.tan(fov / 2);
      const nf = 1 / (near - far);
      return [
        f / aspect, 0, 0, 0,
        0, f, 0, 0,
        0, 0, (far + near) * nf, -1,
        0, 0, 2 * far * near * nf, 0
      ];
    }

    function lookAt(eye: number[], center: number[], up: number[]): number[] {
      const z = [
        eye[0] - center[0],
        eye[1] - center[1],
        eye[2] - center[2]
      ];
      const zLen = Math.sqrt(z[0] * z[0] + z[1] * z[1] + z[2] * z[2]);
      z[0] /= zLen; z[1] /= zLen; z[2] /= zLen;

      const x = [
        up[1] * z[2] - up[2] * z[1],
        up[2] * z[0] - up[0] * z[2],
        up[0] * z[1] - up[1] * z[0]
      ];
      const xLen = Math.sqrt(x[0] * x[0] + x[1] * x[1] + x[2] * x[2]);
      x[0] /= xLen; x[1] /= xLen; x[2] /= xLen;

      const y = [
        z[1] * x[2] - z[2] * x[1],
        z[2] * x[0] - z[0] * x[2],
        z[0] * x[1] - z[1] * x[0]
      ];

      return [
        x[0], y[0], z[0], 0,
        x[1], y[1], z[1], 0,
        x[2], y[2], z[2], 0,
        -(x[0] * eye[0] + x[1] * eye[1] + x[2] * eye[2]),
        -(y[0] * eye[0] + y[1] * eye[1] + y[2] * eye[2]),
        -(z[0] * eye[0] + z[1] * eye[1] + z[2] * eye[2]),
        1
      ];
    }

    
    function render() {
      if (!gl || !canvas || !program) return;

      canvas.width = canvas.clientWidth;
      canvas.height = canvas.clientHeight;
      gl.viewport(0, 0, canvas.width, canvas.height);

      
      const bgColor = isDarkMode ? 0.05 : 0.98;
      gl.clearColor(bgColor, bgColor, bgColor, 1.0);
      gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
      gl.enable(gl.DEPTH_TEST);
      gl.enable(gl.BLEND);
      gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);

      const projectionMatrix = perspective(
        Math.PI / 4,
        canvas.width / canvas.height,
        0.1,
        100
      );

      const camera = cameraRef.current;
      const eye = [
        Math.cos(camera.rotationY) * Math.cos(camera.rotationX) * camera.distance,
        Math.sin(camera.rotationX) * camera.distance,
        Math.sin(camera.rotationY) * Math.cos(camera.rotationX) * camera.distance
      ];

      const modelViewMatrix = lookAt(eye, [0, 0, 0], [0, 1, 0]);

      const uModelViewMatrix = gl.getUniformLocation(program, 'uModelViewMatrix');
      const uProjectionMatrix = gl.getUniformLocation(program, 'uProjectionMatrix');
      const uMassPositions = gl.getUniformLocation(program, 'uMassPositions');
      const uMasses = gl.getUniformLocation(program, 'uMasses');
      const uObjectCount = gl.getUniformLocation(program, 'uObjectCount');
      const uRenderMode = gl.getUniformLocation(program, 'uRenderMode');
      const uTime = gl.getUniformLocation(program, 'uTime');
      const uIsDarkMode = gl.getUniformLocation(program, 'uIsDarkMode');

      gl.uniformMatrix4fv(uProjectionMatrix, false, projectionMatrix);
      gl.uniformMatrix4fv(uModelViewMatrix, false, modelViewMatrix);
      gl.uniform1f(uTime, Date.now() / 1000.0);
      gl.uniform1i(uIsDarkMode, isDarkMode ? 1 : 0);

      const currentObjects = objectsRef.current;
      const currentParticles = particlesRef.current;

      const positions = new Float32Array(30);
      const masses = new Float32Array(10);
      currentObjects.forEach((obj, i) => {
        if (i < 10) {
          positions[i * 3] = obj.x;
          positions[i * 3 + 1] = obj.y;
          positions[i * 3 + 2] = obj.z;
          masses[i] = obj.mass;
        }
      });

      gl.uniform3fv(uMassPositions, positions);
      gl.uniform1fv(uMasses, masses);
      gl.uniform1i(uObjectCount, Math.min(currentObjects.length, 10));

      
      gl.uniform1i(uRenderMode, 0);
      gl.bindBuffer(gl.ARRAY_BUFFER, vertexBuffer);
      gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, indexBuffer);
      gl.vertexAttribPointer(aPosition, 3, gl.FLOAT, false, 0, 0);
      gl.drawElements(gl.LINES, indices.length, gl.UNSIGNED_SHORT, 0);

      
      gl.uniform1i(uRenderMode, 1);
      currentObjects.forEach(obj => {
        drawSphere(gl, program, obj, aPosition);
      });

      
      if (showTrails) {
        gl.uniform1i(uRenderMode, 3);
        currentParticles.forEach(particle => {
          if (particle.trail.length > 1) {
            drawTrail(gl, program, particle.trail, aPosition);
          }
        });
      }
      
      
      gl.uniform1i(uRenderMode, 2);
      currentParticles.forEach(particle => {
        drawParticle(gl, program, particle, aPosition);
      });

      animationFrameRef.current = requestAnimationFrame(render);
    }

    function drawSphere(
      gl: WebGLRenderingContext,
      program: WebGLProgram,
      obj: MassObject,
      aPosition: number
    ) {
      const sphereVertices: number[] = [];
      const sphereIndices: number[] = [];
      const segments = 16;
      const radius = Math.pow(obj.mass, 0.33) * 0.2;

      for (let lat = 0; lat <= segments; lat++) {
        const theta = (lat * Math.PI) / segments;
        const sinTheta = Math.sin(theta);
        const cosTheta = Math.cos(theta);

        for (let lon = 0; lon <= segments; lon++) {
          const phi = (lon * 2 * Math.PI) / segments;
          const sinPhi = Math.sin(phi);
          const cosPhi = Math.cos(phi);

          const x = obj.x + radius * sinTheta * cosPhi;
          const y = obj.y + radius * cosTheta;
          const z = obj.z + radius * sinTheta * sinPhi;

          sphereVertices.push(x, y, z);
        }
      }

      for (let lat = 0; lat < segments; lat++) {
        for (let lon = 0; lon < segments; lon++) {
          const first = lat * (segments + 1) + lon;
          const second = first + segments + 1;

          sphereIndices.push(first, second, first + 1);
          sphereIndices.push(second, second + 1, first + 1);
        }
      }

      const sphereBuffer = gl.createBuffer();
      gl.bindBuffer(gl.ARRAY_BUFFER, sphereBuffer);
      gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(sphereVertices), gl.DYNAMIC_DRAW);
      gl.vertexAttribPointer(aPosition, 3, gl.FLOAT, false, 0, 0);

      const sphereIndexBuffer = gl.createBuffer();
      gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, sphereIndexBuffer);
      gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, new Uint16Array(sphereIndices), gl.DYNAMIC_DRAW);

      const uObjectCount = gl.getUniformLocation(program, 'uObjectCount');
      gl.uniform1i(uObjectCount, 0);
      
      gl.drawElements(gl.TRIANGLES, sphereIndices.length, gl.UNSIGNED_SHORT, 0);
      
      gl.deleteBuffer(sphereBuffer);
      gl.deleteBuffer(sphereIndexBuffer);
    }

    function drawParticle(
      gl: WebGLRenderingContext,
      program: WebGLProgram,
      particle: Particle,
      aPosition: number
    ) {
      const size = 0.1;
      const particleVertices = [
        particle.x + size, particle.y, particle.z,
        particle.x - size, particle.y, particle.z,
        particle.x, particle.y + size, particle.z,
        particle.x, particle.y - size, particle.z,
        particle.x, particle.y, particle.z + size,
        particle.x, particle.y, particle.z - size
      ];
      
      const particleIndices = [
        0, 2, 4,  2, 1, 4,  1, 3, 4,  3, 0, 4,
        0, 2, 5,  2, 1, 5,  1, 3, 5,  3, 0, 5
      ];

      const particleBuffer = gl.createBuffer();
      gl.bindBuffer(gl.ARRAY_BUFFER, particleBuffer);
      gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(particleVertices), gl.DYNAMIC_DRAW);
      gl.vertexAttribPointer(aPosition, 3, gl.FLOAT, false, 0, 0);

      const particleIndexBuffer = gl.createBuffer();
      gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, particleIndexBuffer);
      gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, new Uint16Array(particleIndices), gl.DYNAMIC_DRAW);

      const uObjectCount = gl.getUniformLocation(program, 'uObjectCount');
      gl.uniform1i(uObjectCount, 0);
      
      gl.drawElements(gl.TRIANGLES, particleIndices.length, gl.UNSIGNED_SHORT, 0);
      
      gl.deleteBuffer(particleBuffer);
      gl.deleteBuffer(particleIndexBuffer);
    }

    function drawTrail(
      gl: WebGLRenderingContext,
      program: WebGLProgram,
      trail: Array<{ x: number; y: number; z: number }>,
      aPosition: number
    ) {
      const trailVertices: number[] = [];
      trail.forEach(point => {
        trailVertices.push(point.x, point.y, point.z);
      });

      const trailBuffer = gl.createBuffer();
      gl.bindBuffer(gl.ARRAY_BUFFER, trailBuffer);
      gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(trailVertices), gl.DYNAMIC_DRAW);
      gl.vertexAttribPointer(aPosition, 3, gl.FLOAT, false, 0, 0);

      const uObjectCount = gl.getUniformLocation(program, 'uObjectCount');
      gl.uniform1i(uObjectCount, 0);
      gl.drawArrays(gl.LINE_STRIP, 0, trailVertices.length / 3);
      
      gl.deleteBuffer(trailBuffer);
    }

    render();

    return () => {
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
    };
  }, [showTrails, isDarkMode]);

  const handleMouseDown = (e: React.MouseEvent) => {
    mouseRef.current.isDragging = true;
    mouseRef.current.lastX = e.clientX;
    mouseRef.current.lastY = e.clientY;
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (mouseRef.current.isDragging) {
      const deltaX = e.clientX - mouseRef.current.lastX;
      const deltaY = e.clientY - mouseRef.current.lastY;
      
      cameraRef.current.rotationY += deltaX * 0.01;
      cameraRef.current.rotationX -= deltaY * 0.01;
      cameraRef.current.rotationX = Math.max(-Math.PI / 2, Math.min(Math.PI / 2, cameraRef.current.rotationX));
      
      mouseRef.current.lastX = e.clientX;
      mouseRef.current.lastY = e.clientY;
    }
  };

  const handleMouseUp = () => {
    mouseRef.current.isDragging = false;
  };

  const handleWheel = (e: React.WheelEvent) => {
    e.preventDefault();
    cameraRef.current.distance += e.deltaY * 0.01;
    cameraRef.current.distance = Math.max(6, Math.min(40, cameraRef.current.distance));
  };

  return (
    <canvas
      ref={canvasRef}
      className="w-full h-full"
      onMouseDown={handleMouseDown}
      onMouseMove={handleMouseMove}
      onMouseUp={handleMouseUp}
      onMouseLeave={handleMouseUp}
      onWheel={handleWheel}
    />
  );
}
