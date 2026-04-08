const STEPS = ['FABRIC', 'JACKET', 'TROUSER', 'SUMMARY'];

export default function StepNav({ currentStep, onStepClick }) {
  return (
    <nav className="step-nav">
      {STEPS.map((step, index) => (
        <button
          key={step}
          className={`step-nav__tab ${index === currentStep ? 'step-nav__tab--active' : ''}`}
          onClick={() => onStepClick(index)}
        >
          {step}
        </button>
      ))}
    </nav>
  );
}
