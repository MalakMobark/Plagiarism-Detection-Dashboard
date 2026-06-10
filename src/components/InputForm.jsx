import { motion } from "framer-motion";

const InputForm = ({
  sourceText,
  setSourceText,
  suspiciousText,
  setSuspiciousText,
  threshold,
  setThreshold,
  setResult,
  loading,
  setLoading,
}) => {
  const handleSubmit = async () => {
    setLoading(true);

    setTimeout(() => {
      setResult({
        plagiarism_percentage: 24.5,
        suspicious_full_text: suspiciousText,
        detected_passages: [
          {
            start_index: 10,
            end_index: 50,
            similarity_score: 0.88,
          },
        ],
      });

      setLoading(false);
    }, 2000);
  };

  return (
    <>
      <div className="hero-section">
        <div className="hero-badge">
          AI Powered Detection
        </div>

        <h1 className="hero-title">
          Advanced Plagiarism
          <span> Detection Platform</span>
        </h1>

        <p className="hero-description">
          Compare documents, detect suspicious content,
          and visualize matching passages with
          precision highlighting.
        </p>

        <div className="stats-grid">
          <div className="stat-box">
            <h3>99%</h3>
            <p>Detection Accuracy</p>
          </div>

          <div className="stat-box">
            <h3>Fast</h3>
            <p>Analysis Engine</p>
          </div>

          <div className="stat-box">
            <h3>AI</h3>
            <p>Similarity Matching</p>
          </div>
        </div>
      </div>

      <motion.div
        className="form-card"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h1 className="dashboard-title">
          Plagiarism Detection Dashboard
        </h1>

        <p className="dashboard-subtitle">
          Analyze suspicious content and detect
          plagiarism with AI-powered matching.
        </p>

        <textarea
          placeholder="Source Text..."
          value={sourceText}
          onChange={(e) =>
            setSourceText(e.target.value)
          }
        />

        <textarea
          placeholder="Suspicious Text..."
          value={suspiciousText}
          onChange={(e) =>
            setSuspiciousText(e.target.value)
          }
        />

        <div className="slider-section">
          <label className="slider-label">
            Threshold: {threshold}%
          </label>

          <input
            type="range"
            min="0"
            max="100"
            value={threshold}
            onChange={(e) =>
              setThreshold(e.target.value)
            }
          />
        </div>

        <button
          disabled={loading}
          onClick={handleSubmit}
        >
          {loading
            ? "Checking..."
            : "Check for Plagiarism"}
        </button>
      </motion.div>
    </>
  );
};

export default InputForm;