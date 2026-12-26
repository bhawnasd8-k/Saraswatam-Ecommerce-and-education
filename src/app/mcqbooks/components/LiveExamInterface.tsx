"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import SubmitModal from "./SubmitModal";

interface LiveExamInterfaceProps {
  onNavigate?: (view: string) => void;
}

export default function LiveExamInterface({ onNavigate }: LiveExamInterfaceProps) {
  const router = useRouter();

  const handleNav = (target: string) => {
    if (onNavigate) {
      onNavigate(target);
    } else {
      router.push(`/mcqbooks/${target}`);
    }
  };
  const [currentQIndex, setCurrentQIndex] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState<Record<number, string>>({ 0: "A" });
  const [markedForReview, setMarkedForReview] = useState<Record<number, boolean>>({});
  const [showSubmitModal, setShowSubmitModal] = useState(false);
  const [timeLeft, setTimeLeft] = useState(5995); // 01:39:55 seconds

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const formatTime = (secs: number) => {
    const h = Math.floor(secs / 3600);
    const m = Math.floor((secs % 3600) / 60);
    const s = secs % 60;
    return `${h.toString().padStart(2, "0")}:${m.toString().padStart(2, "0")}:${s.toString().padStart(2, "0")}`;
  };

  const questions = [
    {
      id: 1,
      section: "General Sanskrit Literature",
      questionText: "मेघदूत की रचना किसने की है?",
      options: [
        { label: "A", text: "कालिदास" },
        { label: "B", text: "भवभूति" },
        { label: "C", text: "भास" },
        { label: "D", text: "पाणिनि" },
      ],
    },
    {
      id: 2,
      section: "General Sanskrit Literature",
      questionText: "रामायण के रचयिता कौन हैं?",
      options: [
        { label: "A", text: "महर्षि वाल्मीकि" },
        { label: "B", text: "वेदव्यास" },
        { label: "C", text: "तुलसीदास" },
        { label: "D", text: "कालिदास" },
      ],
    },
    {
      id: 3,
      section: "Sanskrit Grammar",
      questionText: "अष्टाध्यायी के लेखक कौन हैं?",
      options: [
        { label: "A", text: "पाणिनि" },
        { label: "B", text: "पतंजलि" },
        { label: "C", text: "कात्यायन" },
        { label: "D", text: "भट्टोजी दीक्षित" },
      ],
    },
    {
      id: 4,
      section: "General Sanskrit Literature",
      questionText: "महाभारत ग्रन्थ की रचना किसने की?",
      options: [
        { label: "A", text: "वेदव्यास" },
        { label: "B", text: "वाल्मीकि" },
        { label: "C", text: "कालिदास" },
        { label: "D", text: "बाणभट्ट" },
      ],
    },
    {
      id: 5,
      section: "General Sanskrit Literature",
      questionText: "अभिज्ञानशाकुन्तलम् नाटक के लेखक कौन हैं?",
      options: [
        { label: "A", text: "महाकवि कालिदास" },
        { label: "B", text: "श्रीहर्ष" },
        { label: "C", text: "भारवि" },
        { label: "D", text: "माघ" },
      ],
    },
    {
      id: 6,
      section: "General Sanskrit Literature",
      questionText: "कादम्बरी किसकी प्रसिद्ध गद्य कृति है?",
      options: [
        { label: "A", text: "बाणभट्ट" },
        { label: "B", text: "दण्डी" },
        { label: "C", text: "सुबन्धु" },
        { label: "D", text: "भामह" },
      ],
    },
    {
      id: 7,
      section: "General Sanskrit Literature",
      questionText: "किरातार्जुनीयम् महाकाव्य के रचयिता कौन हैं?",
      options: [
        { label: "A", text: "भारवि" },
        { label: "B", text: "माघ" },
        { label: "C", text: "श्रीहर्ष" },
        { label: "D", text: "कालिदास" },
      ],
    },
    {
      id: 8,
      section: "General Sanskrit Literature",
      questionText: "शिशुपालवधम् महाकाव्य के रचयिता कौन हैं?",
      options: [
        { label: "A", text: "महाकवि माघ" },
        { label: "B", text: "कालिदास" },
        { label: "C", text: "भारवि" },
        { label: "D", text: "भवभूति" },
      ],
    },
    {
      id: 9,
      section: "General Sanskrit Literature",
      questionText: "उत्तररामचरितम् किसकी नाट्य रचना है?",
      options: [
        { label: "A", text: "भवभूति" },
        { label: "B", text: "कालिदास" },
        { label: "C", text: "भास" },
        { label: "D", text: "विशाखदत्त" },
      ],
    },
    {
      id: 10,
      section: "General Sanskrit Literature",
      questionText: "मुद्राराक्षस नाटक के रचयिता कौन हैं?",
      options: [
        { label: "A", text: "विशाखदत्त" },
        { label: "B", text: "भवभूति" },
        { label: "C", text: "शूद्रक" },
        { label: "D", text: "भट्टनारायण" },
      ],
    },
    {
      id: 11,
      section: "Sanskrit Grammar & Vyakaran",
      questionText: "संस्कृत वर्णमाला में स्वरों (अच्) की कुल संख्या कितनी मानी गई है?",
      options: [
        { label: "A", text: "9" },
        { label: "B", text: "13" },
        { label: "C", text: "11" },
        { label: "D", text: "33" },
      ],
    },
    {
      id: 12,
      section: "Sanskrit Grammar & Vyakaran",
      questionText: "माहेश्वर सूत्रों की कुल संख्या कितनी है?",
      options: [
        { label: "A", text: "14" },
        { label: "B", text: "12" },
        { label: "C", text: "10" },
        { label: "D", text: "16" },
      ],
    },
    {
      id: 13,
      section: "Sanskrit Grammar & Vyakaran",
      questionText: "'देवर्षि' शब्द में कौन सी सन्धि है?",
      options: [
        { label: "A", text: "गुण सन्धि" },
        { label: "B", text: "दीर्घ सन्धि" },
        { label: "C", text: "वृद्धि सन्धि" },
        { label: "D", text: "अयादि सन्धि" },
      ],
    },
    {
      id: 14,
      section: "Sanskrit Grammar & Vyakaran",
      questionText: "'विद्यालय:' शब्द का सही सन्धि विच्छेद क्या होगा?",
      options: [
        { label: "A", text: "विद्या + आलय:" },
        { label: "B", text: "विद् + आलय:" },
        { label: "C", text: "विद्या + लय:" },
        { label: "D", text: "विदा + आलय:" },
      ],
    },
    {
      id: 15,
      section: "Sanskrit Grammar & Vyakaran",
      questionText: "'रामेण' रूप किस विभक्ति एवं वचन का है?",
      options: [
        { label: "A", text: "तृतीया विभक्ति, एकवचन" },
        { label: "B", text: "द्वितीया विभक्ति, बहुवचन" },
        { label: "C", text: "प्रथमा विभक्ति, द्विवचन" },
        { label: "D", text: "चतुर्थी विभक्ति, एकवचन" },
      ],
    },
    {
      id: 16,
      section: "Sanskrit Grammar & Vyakaran",
      questionText: "'पीताम्बर:' में कौन सा समास है?",
      options: [
        { label: "A", text: "बहुव्रीहि समास" },
        { label: "B", text: "तत्पुरुष समास" },
        { label: "C", text: "द्वन्द्व समास" },
        { label: "D", text: "अव्ययीभाव समास" },
      ],
    },
    {
      id: 17,
      section: "Sanskrit Grammar & Vyakaran",
      questionText: "'पठति' रूप किस लकार का है?",
      options: [
        { label: "A", text: "लट् लकार (वर्तमान काल)" },
        { label: "B", text: "लृट् लकार (भविष्यत् काल)" },
        { label: "C", text: "लोट् लकार (आज्ञार्थक)" },
        { label: "D", text: "लङ् लकार (भूतकाल)" },
      ],
    },
    {
      id: 18,
      section: "Sanskrit Grammar & Vyakaran",
      questionText: "संस्कृत व्याकरण में कुल कितने लकार माने जाते हैं?",
      options: [
        { label: "A", text: "10 लकार" },
        { label: "B", text: "5 लकार" },
        { label: "C", text: "7 लकार" },
        { label: "D", text: "12 लकार" },
      ],
    },
    {
      id: 19,
      section: "Sanskrit Grammar & Vyakaran",
      questionText: "'गत्वा' पद में कौन सा प्रत्यय प्रयुक्त हुआ है?",
      options: [
        { label: "A", text: "क्त्वा प्रत्यय" },
        { label: "B", text: "तुमुन् प्रत्यय" },
        { label: "C", text: "ल्यप् प्रत्यय" },
        { label: "D", text: "शतृ प्रत्यय" },
      ],
    },
    {
      id: 20,
      section: "Sanskrit Grammar & Vyakaran",
      questionText: "'उपसर्ग' संस्कृत व्याकरण में कहाँ प्रयुक्त होते हैं?",
      options: [
        { label: "A", text: "धातु या शब्द के पूर्व में" },
        { label: "B", text: "धातु के अन्त में" },
        { label: "C", text: "वाक्य के मध्य में" },
        { label: "D", text: "पद के पश्चात्" },
      ],
    },
  ];

  const currentQ = questions[currentQIndex] || questions[0];

  const handleSelectOption = (label: string) => {
    setSelectedAnswers((prev) => ({ ...prev, [currentQIndex]: label }));
  };

  const toggleMarkForReview = () => {
    setMarkedForReview((prev) => ({ ...prev, [currentQIndex]: !prev[currentQIndex] }));
  };

  const getQuestionState = (index: number) => {
    if (index === currentQIndex) return "current";
    if (markedForReview[index]) return "marked";
    if (selectedAnswers[index]) return "attempted";
    return "not-attempted";
  };

  return (
    <div className="container py-3">
      {/* Exam Header */}
      <div className="exam-header mb-4 flex-wrap gap-2">
        <div className="d-flex align-items-center gap-2 flex-wrap">
          <span className="fw-bold fs-5">saraswatam</span>
          <span className="opacity-75">|</span>
          <span className="fw-semibold fs-6">Sanskrit Mock Test – 01</span>
        </div>

        <div className="d-flex align-items-center gap-3 ms-auto">
          <div className="text-end">
            <span className="small d-block text-white-50" style={{ fontSize: "11px" }}>Time Left</span>
            <span className="fw-bold fs-5 text-warning" style={{ color: "#ffd166" }}>{formatTime(timeLeft)}</span>
          </div>

          <div className="d-flex align-items-center gap-2 border-start ps-2 border-white-50">
            <div className="rounded-circle bg-white text-dark d-flex align-items-center justify-content-center fw-bold" style={{ width: "32px", height: "32px", fontSize: "13px" }}>
              RS
            </div>
            <span className="fw-medium small d-none d-sm-inline">Rahul Sharma</span>
          </div>
        </div>
      </div>

      <div className="row g-4">
        {/* Main Question Panel */}
        <div className="col-lg-8">
          <div className="saras-card mb-3">
            <div className="d-flex justify-content-between align-items-center border-bottom pb-3 mb-3">
              <div>
                <span className="fw-bold text-warning" style={{ color: "#DE9443" }}>
                  Question {currentQIndex + 1} of 100
                </span>
                <div className="text-muted small">Section: {currentQ.section}</div>
              </div>

              {/* Question Timer */}
              <div className="d-flex gap-2 text-center small">
                <div className="p-2 rounded bg-light border">
                  <span className="d-block text-muted" style={{ fontSize: "11px" }}>Time Given</span>
                  <span className="fw-bold">01:00</span>
                </div>
                <div className="p-2 rounded bg-light border">
                  <span className="d-block text-muted" style={{ fontSize: "11px" }}>Time Taken</span>
                  <span className="fw-bold text-success">00:45</span>
                </div>
              </div>
            </div>

            {/* Question Text */}
            <h4 className="fw-bold fs-5 mb-4">{currentQ.questionText}</h4>

            {/* Answer Options */}
            <div className="mb-4">
              {currentQ.options.map((opt) => {
                const isSelected = selectedAnswers[currentQIndex] === opt.label;
                return (
                  <div
                    key={opt.label}
                    className={`question-option-card ${isSelected ? "selected" : ""}`}
                    onClick={() => handleSelectOption(opt.label)}
                  >
                    <span
                      className={`badge rounded-circle p-2 ${
                        isSelected ? "bg-warning text-white" : "bg-light text-dark border"
                      }`}
                      style={{ width: "32px", height: "32px", background: isSelected ? "#DE9443" : "" }}
                    >
                      {opt.label}
                    </span>
                    <span className="fs-6">{opt.text}</span>
                  </div>
                );
              })}
            </div>

            {/* Secondary Controls */}
            <div className="d-flex flex-wrap gap-2 pt-3 border-top justify-content-between">
              <div className="d-flex gap-2 flex-wrap">
                <button
                  className={`btn btn-sm ${markedForReview[currentQIndex] ? "btn-purple text-white" : "btn-outline-secondary"}`}
                  style={{ backgroundColor: markedForReview[currentQIndex] ? "#6f42c1" : "" }}
                  onClick={toggleMarkForReview}
                >
                  <i className="fa-regular fa-bookmark me-1"></i> Mark for Review
                </button>
                <button className="btn btn-outline-secondary btn-sm">
                  <i className="fa-regular fa-floppy-disk me-1"></i> Save Question
                </button>
              </div>
              <button className="btn btn-outline-danger btn-sm">
                <i className="fa-regular fa-flag me-1"></i> Report Question
              </button>
            </div>
          </div>

          {/* Bottom Action Bar */}
          <div className="saras-card p-3 d-flex flex-wrap justify-content-between align-items-center gap-2 exam-bottom-actions">
            <button
              className="saras-btn-outline exam-action-btn"
              disabled={currentQIndex === 0}
              onClick={() => setCurrentQIndex((prev) => Math.max(0, prev - 1))}
            >
              <i className="fa-solid fa-chevron-left"></i> Previous
            </button>

            <div className="d-flex gap-2 flex-wrap exam-action-group">
              <button
                className="saras-btn-primary exam-action-btn"
                onClick={() => setCurrentQIndex((prev) => Math.min(questions.length - 1, prev + 1))}
              >
                Save &amp; Next
              </button>
              <button
                className="saras-btn-outline exam-action-btn"
                onClick={() => setCurrentQIndex((prev) => Math.min(questions.length - 1, prev + 1))}
              >
                Next <i className="fa-solid fa-chevron-right"></i>
              </button>
            </div>
          </div>
        </div>

        {/* Right Question Palette Sidebar */}
        <div className="col-lg-4">
          <div className="saras-card">
            <h5 className="fw-bold fs-6 mb-3">Question Palette</h5>

            {/* Legend Statuses */}
            <div className="row g-2 mb-3 text-muted" style={{ fontSize: "12px" }}>
              <div className="col-6 d-flex align-items-center gap-2">
                <span className="palette-btn not-attempted" style={{ width: "20px", height: "20px" }}></span>
                Not Attempted
              </div>
              <div className="col-6 d-flex align-items-center gap-2">
                <span className="palette-btn attempted" style={{ width: "20px", height: "20px" }}></span>
                Attempted
              </div>
              <div className="col-6 d-flex align-items-center gap-2">
                <span className="palette-btn marked" style={{ width: "20px", height: "20px" }}></span>
                Marked for Review
              </div>
              <div className="col-6 d-flex align-items-center gap-2">
                <span className="palette-btn current" style={{ width: "20px", height: "20px" }}></span>
                Current Question
              </div>
            </div>

            {/* Number Grid */}
            <div className="d-flex flex-wrap gap-2 mb-4">
              {Array.from({ length: 20 }, (_, idx) => {
                const state = getQuestionState(idx);
                return (
                  <button
                    key={idx}
                    className={`palette-btn ${state}`}
                    onClick={() => setCurrentQIndex(idx < questions.length ? idx : 0)}
                  >
                    {idx + 1}
                  </button>
                );
              })}
            </div>

            <button
              className="saras-btn-primary w-100 py-2 fs-6"
              onClick={() => setShowSubmitModal(true)}
            >
              Submit Test
            </button>
          </div>
        </div>
      </div>

      {/* Submit Modal */}
      {showSubmitModal && (
        <SubmitModal
          onClose={() => setShowSubmitModal(false)}
          onSubmit={() => {
            setShowSubmitModal(false);
            handleNav("result");
          }}
        />
      )}
    </div>
  );
}
