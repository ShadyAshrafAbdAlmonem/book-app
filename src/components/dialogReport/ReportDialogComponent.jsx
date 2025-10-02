import React from "react";
import "./reportDialogStyle.css";

const ReportDialogComponent = ({
  isOpen,
  onClose,
  onSubmit,
  bookName,
  reportReasons,
  onReasonChange,
}) => {
  if (!isOpen) return null;

  return (
    <div className="report-dialog-overlay">
      <div className="report-dialog">
        <h3>Report Book</h3>
        <p>Reason for Reporting "{bookName}"</p>

        <div className="report-reason">
          <label>Contains religious incitement</label>
          <input
            type="checkbox"
            name="religious"
            checked={reportReasons.religious}
            onChange={onReasonChange}
          />
        </div>
        <div className="report-reason">
          <label>Contains political incitement</label>
          <input
            type="checkbox"
            name="political"
            checked={reportReasons.political}
            onChange={onReasonChange}
          />
        </div>
        <div className="report-reason">
          <label>Contains violence</label>
          <input
            type="checkbox"
            name="violence"
            checked={reportReasons.violence}
            onChange={onReasonChange}
          />
        </div>
        <div className="report-reason">
          <label>Contains foul language</label>
          <input
            type="checkbox"
            name="foulLanguage"
            checked={reportReasons.foulLanguage}
            onChange={onReasonChange}
          />
        </div>
        <div className="report-reason">
          <label>Contains insulting words</label>
          <input
            type="checkbox"
            name="insulting"
            checked={reportReasons.insulting}
            onChange={onReasonChange}
          />
        </div>
        <div className="report-reason">
          <label>Contains pornographic words</label>
          <input
            type="checkbox"
            name="pornographic"
            checked={reportReasons.pornographic}
            onChange={onReasonChange}
          />
        </div>

        <div className="report-dialog-actions">
          <button className="cancel-btn" onClick={onClose}>Cancel</button>
          <button className="submit-btn" onClick={onSubmit}>Submit</button>
        </div>
      </div>
    </div>
  );
};

export default ReportDialogComponent;
