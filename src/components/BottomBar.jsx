export default function BottomBar({ fabric, currentStep, onNext, onGoToSummary }) {
  return (
    <div className="bottom-bar">
      <div className="bottom-bar__fabric-info">
        {fabric ? (
          <>
            <span className="bottom-bar__fabric-name">{fabric.name.toUpperCase()}</span>
            <div className="bottom-bar__fabric-details">
              <span className="bottom-bar__detail">
                <span className="bottom-bar__detail-label">Composition</span>
                <span className="bottom-bar__detail-value">{fabric.composition}</span>
              </span>
              <span className="bottom-bar__detail">
                <span className="bottom-bar__detail-label">Season</span>
                <span className="bottom-bar__detail-value">{fabric.season}</span>
              </span>
            </div>
          </>
        ) : (
          <span className="bottom-bar__fabric-name">Select a fabric to begin</span>
        )}
      </div>
      <div className="bottom-bar__actions">
        {currentStep > 0 && currentStep < 3 && (
          <button className="bottom-bar__btn bottom-bar__btn--secondary" onClick={onGoToSummary}>
            GO TO SUMMARY
          </button>
        )}
        {currentStep < 3 && (
          <button className="bottom-bar__btn bottom-bar__btn--primary" onClick={onNext}>
            NEXT STEP
          </button>
        )}
      </div>
    </div>
  );
}
