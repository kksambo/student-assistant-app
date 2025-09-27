import React, { useState } from "react";
import {
  FaHome,
  FaRobot,
  FaBook,
  FaBrain,
  FaHandHoldingUsd,
  FaGraduationCap,
  FaUniversity,
  FaHeartbeat,
  FaComments,
  FaArrowRight,
} from "react-icons/fa";
import "./StudentSupport.css";

const StudentSupport = () => {
  const [activeTab, setActiveTab] = useState("home");
  const [aiMessage, setAiMessage] = useState("");
  const [aiResponse, setAiResponse] = useState("");

  const handleAiSubmit = (e) => {
    e.preventDefault();
    if (aiMessage.trim() === "") return;

    // Simulate AI response based on message content
    if (aiMessage.toLowerCase().includes("stress")) {
      setAiResponse(
        "I understand you're dealing with stress. I can suggest mindfulness exercises, time management techniques, or connect you with campus counseling services. Would you like me to provide specific resources?"
      );
    } else if (aiMessage.toLowerCase().includes("financial")) {
      setAiResponse(
        "For financial guidance, I can help you explore scholarship opportunities, budgeting tools, or connect you with the financial aid office. What specific financial concern can I assist with?"
      );
    } else {
      setAiResponse(
        "Thank you for your message. I'm here to help with academic stress, financial guidance, or connecting you with university resources. Could you please provide more details about how I can assist you today?"
      );
    }

    setAiMessage("");
  };

  const quickStressOption = () => {
    setAiMessage("I need help coping with stress.");
    setAiResponse(
      "I understand you're dealing with stress. I can suggest mindfulness exercises, time management techniques, or connect you with campus counseling services. Would you like me to provide specific resources?"
    );
  };

  return (
    <div className="student-support">
      {/* Header */}
      <header className="support-header">
        <h1>
          <FaGraduationCap className="header-icon" /> STUDENT SUPPORT
        </h1>
      </header>

      {/* Navigation Tabs */}
      <nav className="support-nav">
        <div
          className={`nav-item ${activeTab === "home" ? "active" : ""}`}
          onClick={() => setActiveTab("home")}
        >
          <FaHome className="nav-icon" />
          <span>Home</span>
        </div>
        <div
          className={`nav-item ${activeTab === "ai" ? "active" : ""}`}
          onClick={() => setActiveTab("ai")}
        >
          <FaRobot className="nav-icon" />
          <span>AI Assistance</span>
        </div>
        <div
          className={`nav-item ${activeTab === "resources" ? "active" : ""}`}
          onClick={() => setActiveTab("resources")}
        >
          <FaBook className="nav-icon" />
          <span>Resource Center</span>
        </div>
      </nav>

      {/* Main Content */}
      <main className="support-main">
        {/* Home Tab */}
        {activeTab === "home" && (
          <div className="tab-content home-tab">
            <div className="services-section">
              <h2>Student Support Services</h2>
              <div className="services-grid">
                <div className="service-card">
                  <div className="service-icon">
                    <FaBrain />
                  </div>
                  <h3>Manage Stress</h3>
                  <p>
                    Tools and techniques to help you manage academic stress and
                    maintain mental wellness.
                  </p>
                </div>
                <div className="service-card">
                  <div className="service-icon">
                    <FaRobot />
                  </div>
                  <h3>AI Assistance</h3>
                  <p>
                    Get personalized support and guidance from our AI assistant
                    anytime.
                  </p>
                </div>
                <div className="service-card">
                  <div className="service-icon">
                    <FaHandHoldingUsd />
                  </div>
                  <h3>Financial Guidance</h3>
                  <p>
                    Resources for managing your finances, scholarships, and
                    budgeting during studies.
                  </p>
                </div>
                <div className="service-card">
                  <div className="service-icon">
                    <FaBook />
                  </div>
                  <h3>Resource Center</h3>
                  <p>
                    Access all available university resources and support
                    services in one place.
                  </p>
                </div>
              </div>
            </div>

            <div className="get-support-section">
              <div className="support-cta">
                <h2>Get Support</h2>
                <p>Services</p>
                <button className="cta-button">
                  Connect with Support <FaArrowRight className="button-icon" />
                </button>
              </div>
            </div>
          </div>
        )}

        {/* AI Assistance Tab */}
        {activeTab === "ai" && (
          <div className="tab-content ai-tab">
            <div className="ai-header">
              <h2>
                <FaRobot className="tab-title-icon" /> AI Assistance
              </h2>
              <p>How can I help you today?</p>
            </div>

            <div className="ai-chat-container">
              <div className="ai-message">
                <div className="ai-avatar">
                  <FaRobot />
                </div>
                <div className="message-content">
                  <p>Hello! I'm your virtual assistant. How can I help you?</p>
                </div>
              </div>

              <div className="quick-options">
                <div className="option-label">Quick options:</div>
                <button className="quick-option" onClick={quickStressOption}>
                  I need help coping with stress.
                </button>
              </div>

              {aiResponse && (
                <div className="ai-message">
                  <div className="ai-avatar">
                    <FaRobot />
                  </div>
                  <div className="message-content">
                    <p>{aiResponse}</p>
                  </div>
                </div>
              )}

              <form onSubmit={handleAiSubmit} className="message-form">
                <div className="input-container">
                  <input
                    type="text"
                    value={aiMessage}
                    onChange={(e) => setAiMessage(e.target.value)}
                    placeholder="Type a message..."
                    className="message-input"
                  />
                  <button type="submit" className="send-button">
                    <FaComments />
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        {/* Resource Center Tab */}
        {activeTab === "resources" && (
          <div className="tab-content resources-tab">
            <div className="resources-header">
              <h2>
                <FaBook className="tab-title-icon" /> Resource Center
              </h2>
              <p>Access university resources and support services</p>
            </div>

            <div className="resources-grid">
              <div className="resource-card">
                <div className="resource-icon">
                  <FaGraduationCap />
                </div>
                <h3>Reliable Sources</h3>
                <p>
                  Trusted academic references, research databases, and citation
                  tools.
                </p>
              </div>
              <div className="resource-card">
                <div className="resource-icon">
                  <FaUniversity />
                </div>
                <h3>University Services</h3>
                <p>
                  Access all university-provided services, facilities, and
                  administrative support.
                </p>
              </div>
              <div className="resource-card">
                <div className="resource-icon">
                  <FaHeartbeat />
                </div>
                <h3>Health & Wellness</h3>
                <p>
                  Resources for maintaining physical and mental health,
                  counseling, and wellness programs.
                </p>
              </div>
              <div className="resource-card">
                <div className="resource-icon">
                  <FaBook />
                </div>
                <h3>Academic Support</h3>
                <p>
                  Tutoring, writing centers, academic advising, and study
                  resources.
                </p>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
};

export default StudentSupport;
