import React from 'react';
import { cn } from '@/lib/utils';

const StepIndicator = ({ steps, currentStep }) => {
  return (
    <div className="flex items-center justify-center space-x-4 md:space-x-8 mb-12">
      {steps.map((step, index) => (
        <React.Fragment key={step.id}>
          <div className="flex flex-col items-center">
            <div
              className={cn(
                'step-indicator w-10 h-10 md:w-12 md:h-12 rounded-full flex items-center justify-center font-bold border-2',
                currentStep === step.id ? 'active border-primary' : 'border-border',
                currentStep > step.id ? 'completed bg-secondary' : 'bg-background'
              )}
            >
              {step.icon}
            </div>
            <p className={cn(
              'mt-2 text-xs md:text-sm text-center transition-colors',
              currentStep === step.id ? 'text-primary' : 'text-muted-foreground'
            )}>
              {step.name}
            </p>
          </div>
          {index < steps.length - 1 && (
            <div className={cn(
              'flex-1 h-1 rounded-full transition-colors',
              currentStep > index + 1 ? 'bg-primary' : 'bg-border'
            )}></div>
          )}
        </React.Fragment>
      ))}
    </div>
  );
};

export default StepIndicator;