import { useState } from 'react';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';

interface Props {
  isDarkMode: boolean;
  onClose: () => void;
}

const tutorialSteps = [
  {
    title: "Welcome to Gravity Simulation",
    content: "This interactive 3D visualization demonstrates Einstein's theory of general relativity. Massive objects bend spacetime, creating gravitational fields that affect nearby objects.",
    tips: [
      "The grid represents spacetime fabric",
      "Depressions show gravitational wells",
      "Objects follow curved paths (orbits)"
    ]
  },
  {
    title: "Camera Controls",
    content: "Navigate the 3D space to view the simulation from different angles.",
    tips: [
      "Drag: Rotate the camera around the scene",
      "Scroll: Zoom in and out",
      "The camera orbits around the center of mass"
    ]
  },
  {
    title: "Object Interaction",
    content: "Select and manipulate gravitating objects in real-time.",
    tips: [
      "Click any object to select it (turns blue)",
      "Drag selected objects to move them in space",
      "Click empty space to deselect",
      "Objects retain their new positions"
    ]
  },
  {
    title: "Adding Objects",
    content: "Create complex orbital systems by adding planets and test particles.",
    tips: [
      "Add Planet: Creates a massive object in orbit",
      "Add Particles: Spawns 10 test particles",
      "New objects have calculated orbital velocities"
    ]
  },
  {
    title: "Simulation Controls",
    content: "Adjust physics parameters to explore different scenarios.",
    tips: [
      "Speed: Control simulation time (0.1× to 3×)",
      "Gravity: Adjust gravitational constant G",
      "Lock Center: Keep central mass fixed in place",
      "Trails: Show orbital paths over time"
    ]
  },
  {
    title: "Preset Systems",
    content: "Load pre-configured astronomical scenarios.",
    tips: [
      "Binary System: Two stars orbiting each other",
      "Solar System: Central star with 5 planets",
      "Figure-8: Special three-body configuration",
      "Chaotic Dance: Complex multi-body system"
    ]
  },
  {
    title: "Advanced Features",
    content: "Explore additional visualization and analysis tools.",
    tips: [
      "Velocity Vectors: See object motion direction/speed",
      "Energy Graph: Monitor system energy conservation",
      "Object Editor: Fine-tune mass and velocity",
      "Save/Load: Preserve interesting configurations"
    ]
  },
  {
    title: "Keyboard Shortcuts",
    content: "Use keyboard commands for quick access to features.",
    tips: [
      "Space: Pause/Resume simulation",
      "R: Reset to default state",
      "V: Toggle velocity vectors",
      "T: Toggle particle trails",
      "Delete: Remove selected object",
      "Ctrl+Z: Undo last action",
      "Ctrl+Y: Redo action"
    ]
  }
];

export function TutorialOverlay({ isDarkMode, onClose }: Props) {
  const [currentStep, setCurrentStep] = useState(0);

  const handleNext = () => {
    if (currentStep < tutorialSteps.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      onClose();
    }
  };

  const handlePrevious = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  const step = tutorialSteps[currentStep];

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <Card className={`${isDarkMode ? 'bg-neutral-900 border-neutral-700' : 'bg-white border-neutral-300'} max-w-lg w-full p-6 relative`}>
        <Button
          variant="ghost"
          size="icon"
          onClick={onClose}
          className={`absolute top-2 right-2 ${isDarkMode ? 'text-neutral-400 hover:text-neutral-200' : 'text-neutral-600 hover:text-neutral-900'}`}
        >
          <X className="w-4 h-4" />
        </Button>

        <div className="space-y-4">
          <div>
            <div className={`text-xs ${isDarkMode ? 'text-neutral-500' : 'text-neutral-600'} mb-1`}>
              Step {currentStep + 1} of {tutorialSteps.length}
            </div>
            <h2 className={`${isDarkMode ? 'text-neutral-100' : 'text-neutral-900'} mb-2`}>
              {step.title}
            </h2>
            <p className={`text-sm ${isDarkMode ? 'text-neutral-400' : 'text-neutral-600'} mb-3`}>
              {step.content}
            </p>
          </div>

          <div className={`${isDarkMode ? 'bg-neutral-800/50 border-neutral-700' : 'bg-neutral-50 border-neutral-200'} border rounded p-3`}>
            <div className="space-y-1.5">
              {step.tips.map((tip, index) => (
                <div key={index} className="flex items-start gap-2">
                  <div className={`w-1 h-1 rounded-full mt-1.5 flex-shrink-0 ${isDarkMode ? 'bg-neutral-500' : 'bg-neutral-400'}`} />
                  <span className={`text-xs ${isDarkMode ? 'text-neutral-300' : 'text-neutral-700'}`}>
                    {tip}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="flex items-center justify-between pt-2">
            <Button
              variant="outline"
              size="sm"
              onClick={handlePrevious}
              disabled={currentStep === 0}
              className={`${isDarkMode ? 'bg-neutral-800 border-neutral-600 text-neutral-200 hover:bg-neutral-700' : 'bg-white border-neutral-300 text-neutral-700 hover:bg-neutral-100'}`}
            >
              <ChevronLeft className="w-3.5 h-3.5 mr-1" />
              Previous
            </Button>

            <div className="flex gap-1">
              {tutorialSteps.map((_, index) => (
                <div
                  key={index}
                  className={`w-1.5 h-1.5 rounded-full transition-colors ${
                    index === currentStep
                      ? isDarkMode ? 'bg-neutral-300' : 'bg-neutral-700'
                      : isDarkMode ? 'bg-neutral-700' : 'bg-neutral-300'
                  }`}
                />
              ))}
            </div>

            <Button
              variant="outline"
              size="sm"
              onClick={handleNext}
              className={`${isDarkMode ? 'bg-neutral-800 border-neutral-600 text-neutral-200 hover:bg-neutral-700' : 'bg-white border-neutral-300 text-neutral-700 hover:bg-neutral-100'}`}
            >
              {currentStep === tutorialSteps.length - 1 ? 'Finish' : 'Next'}
              {currentStep !== tutorialSteps.length - 1 && <ChevronRight className="w-3.5 h-3.5 ml-1" />}
            </Button>
          </div>
        </div>
      </Card>
    </div>
  );
}
