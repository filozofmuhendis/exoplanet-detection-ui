"use client"

import { CheckCircle, Circle, ArrowRight } from "lucide-react"

interface Step {
  id: string
  title: string
  description: string
}

interface StepperBarProps {
  steps: Step[]
  currentStep: string
  completedSteps: string[]
  onStepClick?: (stepId: string) => void
}

export function StepperBar({ steps, currentStep, completedSteps, onStepClick }: StepperBarProps) {
  const getCurrentStepIndex = () => {
    return steps.findIndex(step => step.id === currentStep)
  }

  const isStepCompleted = (stepId: string) => {
    return completedSteps.includes(stepId)
  }

  const isStepActive = (stepId: string) => {
    return currentStep === stepId
  }

  const isStepAccessible = (stepIndex: number) => {
    // A step is accessible if all previous steps are completed or if it's the current step
    const currentIndex = getCurrentStepIndex()
    return stepIndex <= currentIndex || steps.slice(0, stepIndex).every(step => isStepCompleted(step.id))
  }

  return (
    <div className="w-full mb-8">
      <div className="flex items-center justify-between relative">
        {/* Progress line */}
        <div className="absolute top-6 left-6 right-6 h-0.5 bg-white/20 -z-10">
          <div 
            className="h-full bg-gradient-to-r from-purple-500 to-cyan-500 transition-all duration-500"
            style={{ 
              width: `${(completedSteps.length / (steps.length - 1)) * 100}%` 
            }}
          />
        </div>

        {steps.map((step, index) => {
          const isCompleted = isStepCompleted(step.id)
          const isActive = isStepActive(step.id)
          const isAccessible = isStepAccessible(index)

          return (
            <div key={step.id} className="flex flex-col items-center relative">
              {/* Step circle */}
              <button
                onClick={() => isAccessible && onStepClick?.(step.id)}
                disabled={!isAccessible}
                className={`
                  w-12 h-12 rounded-full flex items-center justify-center
                  transition-all duration-300 relative z-10
                  ${isCompleted 
                    ? 'bg-green-500 text-white shadow-lg shadow-green-500/30' 
                    : isActive 
                      ? 'bg-purple-500 text-white shadow-lg shadow-purple-500/30 animate-pulse' 
                      : isAccessible
                        ? 'bg-white/10 text-white/60 hover:bg-white/20 cursor-pointer'
                        : 'bg-white/5 text-white/30 cursor-not-allowed'
                  }
                `}
              >
                {isCompleted ? (
                  <CheckCircle className="h-6 w-6" />
                ) : (
                  <span className="text-sm font-semibold">{index + 1}</span>
                )}
              </button>

              {/* Step info */}
              <div className="mt-3 text-center max-w-32">
                <p className={`
                  text-sm font-medium leading-tight
                  ${isActive 
                    ? 'text-white' 
                    : isCompleted 
                      ? 'text-green-400' 
                      : 'text-white/60'
                  }
                `}>
                  {step.title}
                </p>
                <p className="text-xs text-white/50 mt-1 leading-tight">
                  {step.description}
                </p>
              </div>

              {/* Active step indicator */}
              {isActive && (
                <div className="absolute -bottom-2 left-1/2 transform -translate-x-1/2">
                  <div className="w-2 h-2 bg-purple-500 rounded-full animate-bounce" />
                </div>
              )}
            </div>
          )
        })}
      </div>

      {/* Current step info */}
      <div className="mt-8 text-center">
        <div className="inline-flex items-center gap-2 px-4 py-2 glass rounded-full border border-white/20">
          <Circle className="h-4 w-4 text-purple-400" />
          <span className="text-sm text-white">
            Adım {getCurrentStepIndex() + 1} / {steps.length}: {' '}
            <span className="font-medium">
              {steps.find(step => step.id === currentStep)?.title}
            </span>
          </span>
        </div>
      </div>
    </div>
  )
}

// Compact horizontal stepper for mobile
export function CompactStepper({ steps, currentStep, completedSteps }: Omit<StepperBarProps, 'onStepClick'>) {
  const currentIndex = steps.findIndex(step => step.id === currentStep)
  const progress = ((currentIndex + 1) / steps.length) * 100

  return (
    <div className="w-full mb-6 lg:hidden">
      <div className="flex items-center justify-between mb-3">
        <span className="text-sm text-white/70">İlerleme</span>
        <span className="text-sm font-medium text-white">
          {currentIndex + 1} / {steps.length}
        </span>
      </div>
      
      <div className="w-full bg-white/10 rounded-full h-2 mb-3">
        <div 
          className="bg-gradient-to-r from-purple-500 to-cyan-500 h-2 rounded-full transition-all duration-500"
          style={{ width: `${progress}%` }}
        />
      </div>
      
      <div className="text-center">
        <p className="text-sm font-medium text-white">
          {steps[currentIndex]?.title}
        </p>
        <p className="text-xs text-white/60">
          {steps[currentIndex]?.description}
        </p>
      </div>
    </div>
  )
}