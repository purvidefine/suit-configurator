import { useState, useCallback } from 'react';
import StepNav from './StepNav';
import BottomBar from './BottomBar';
import GarmentPreview from './GarmentPreview';
import FabricStep from './FabricStep';
import JacketStep from './JacketStep';
import TrouserStep from './TrouserStep';
import SummaryStep from './SummaryStep';
import jacketOptions from '../data/jacketOptions';
import trouserOptions from '../data/trouserOptions';

function getDefaults(options) {
  const defaults = {};
  Object.entries(options).forEach(([key, opt]) => {
    defaults[key] = opt.default;
  });
  return defaults;
}

export default function Configurator() {
  const [currentStep, setCurrentStep] = useState(0);
  const [selectedFabric, setSelectedFabric] = useState(null);
  const [jacketSelections, setJacketSelections] = useState(getDefaults(jacketOptions));
  const [trouserSelections, setTrouserSelections] = useState(getDefaults(trouserOptions));
  const [isOpen, setIsOpen] = useState(false);

  const handleNext = useCallback(() => {
    setCurrentStep((prev) => Math.min(prev + 1, 3));
  }, []);

  const handleGoToSummary = useCallback(() => {
    setCurrentStep(3);
  }, []);

  const handleStepClick = useCallback((step) => {
    setCurrentStep(step);
  }, []);

  const handleSelectFabric = useCallback((fabric) => {
    setSelectedFabric(fabric);
  }, []);

  const handleClose = useCallback(() => {
    setIsOpen(false);
    setCurrentStep(0);
  }, []);

  if (!isOpen) {
    return (
      <div className="configurator-landing">
        <div className="configurator-landing__hero">
          <h1 className="configurator-landing__heading">
            START NOW TO PERSONALIZE YOUR <span>UNIQUE CREATION</span>
          </h1>
        </div>
        <div className="configurator-landing__grid">
          <div className="configurator-landing__card" onClick={() => setIsOpen(true)}>
            <div className="configurator-landing__card-image">
              <svg viewBox="0 0 300 400" width="200" height="280" fill="#2c3e2d">
                <path d="M75 60 L60 65 L40 80 L25 120 L20 200 L18 350 L22 380 L75 385 L80 370 L85 385 L140 390 L150 385 L160 390 L215 385 L220 370 L225 385 L278 380 L282 350 L280 200 L275 120 L260 80 L240 65 L225 60" />
                <path d="M75 60 L100 45 L120 35 L135 30 L150 28 L165 30 L180 35 L200 45 L225 60 L210 90 L190 110 L175 100 L165 75 L155 65 L150 63 L145 65 L135 75 L125 100 L110 110 L90 90 Z" opacity="0.85"/>
                <path d="M25 120 L10 200 L5 300 L8 340 L55 345 L60 330 L55 200 L40 130" opacity="0.92"/>
                <path d="M275 120 L290 200 L295 300 L292 340 L245 345 L240 330 L245 200 L260 130" opacity="0.92"/>
              </svg>
            </div>
            <button className="configurator-landing__btn">CUSTOMIZE SUIT</button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="configurator">
      <div className="configurator__preview">
        <GarmentPreview
          fabricColor={selectedFabric?.color}
          fabricPattern={selectedFabric?.pattern}
          currentStep={currentStep}
          jacketSelections={jacketSelections}
          trouserSelections={trouserSelections}
        />
      </div>

      <div className="configurator__panel">
        <button className="configurator__close" onClick={handleClose} aria-label="Close">
          <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2">
            <line x1="18" y1="6" x2="6" y2="18" />
            <line x1="6" y1="6" x2="18" y2="18" />
          </svg>
        </button>

        <StepNav currentStep={currentStep} onStepClick={handleStepClick} />

        <div className="configurator__content">
          {currentStep === 0 && (
            <FabricStep
              selectedFabricId={selectedFabric?.id}
              onSelectFabric={handleSelectFabric}
            />
          )}
          {currentStep === 1 && (
            <JacketStep
              selections={jacketSelections}
              onUpdate={setJacketSelections}
            />
          )}
          {currentStep === 2 && (
            <TrouserStep
              selections={trouserSelections}
              onUpdate={setTrouserSelections}
            />
          )}
          {currentStep === 3 && (
            <SummaryStep
              fabric={selectedFabric}
              jacketSelections={jacketSelections}
              trouserSelections={trouserSelections}
            />
          )}
        </div>
      </div>

      <BottomBar
        fabric={selectedFabric}
        currentStep={currentStep}
        onNext={handleNext}
        onGoToSummary={handleGoToSummary}
      />
    </div>
  );
}
