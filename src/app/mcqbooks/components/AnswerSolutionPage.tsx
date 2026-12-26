"use client";

import React, { useState } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";

interface AnswerSolutionPageProps {
  onNavigate?: (view: string) => void;
}

export default function AnswerSolutionPage({ onNavigate }: AnswerSolutionPageProps) {
  const router = useRouter();

  const handleNav = (target: string) => {
    if (onNavigate) {
      onNavigate(target);
    } else {
      router.push(`/mcqbooks/${target}`);
    }
  };
  const [activeQIndex, setActiveQIndex] = useState(0);

  const solutionData = [
    {
      id: 1,
      question: "मेघदूत की रचना किसने की है?",
      options: ["A. कालिदास", "B. भवभूति", "C. भास", "D. पाणिनि"],
      studentAnswer: "A. कालिदास",
      correctAnswer: "A. कालिदास",
      isCorrect: true,
      explanation:
        "मेघदूतम् महाकवि कालिदास की एक महान संस्कृत काव्य रचना है। इसमें एक यक्ष द्वारा मेघ (बादल) को दूत बनाकर अपनी प्रेयसी तक सन्देश पहुँचाने की कथा वर्णित है।",
    },
    {
      id: 2,
      question: "रामायण के रचयिता कौन हैं?",
      options: ["A. महर्षि वाल्मीकि", "B. वेदव्यास", "C. तुलसीदास", "D. कालिदास"],
      studentAnswer: "A. महर्षि वाल्मीकि",
      correctAnswer: "A. महर्षि वाल्मीकि",
      isCorrect: true,
      explanation:
        "रामायण संस्कृत साहित्य का आदिकाव्य है तथा इसके रचयिता महर्षि वाल्मीकि हैं, जिन्हें आदिकवि कहा जाता है।",
    },
    {
      id: 3,
      question: "अष्टाध्यायी के लेखक कौन हैं?",
      options: ["A. पाणिनि", "B. पतंजलि", "C. कात्यायन", "D. भट्टोजी दीक्षित"],
      studentAnswer: "B. पतंजलि",
      correctAnswer: "A. पाणिनि",
      isCorrect: false,
      explanation:
        "अष्टाध्यायी संस्कृत व्याकरण का एक अत्यंत प्रामाणिक ग्रन्थ है जिसकी रचना महर्षि पाणिनि ने की थी। इसमें 8 अध्याय और लगभग 4000 सूत्र हैं।",
    },
    {
      id: 4,
      question: "महाभारत ग्रन्थ की रचना किसने की?",
      options: ["A. वेदव्यास", "B. वाल्मीकि", "C. कालिदास", "D. बाणभट्ट"],
      studentAnswer: "A. वेदव्यास",
      correctAnswer: "A. वेदव्यास",
      isCorrect: true,
      explanation:
        "महाभारत महर्षि कृष्णद्वैपायन वेदव्यास जी द्वारा रचित विश्व का सबसे बड़ा महाकाव्य ग्रन्थ है जिसमें एक लाख श्लोक हैं।",
    },
    {
      id: 5,
      question: "अभिज्ञानशाकुन्तलम् नाटक के लेखक कौन हैं?",
      options: ["A. महाकवि कालिदास", "B. श्रीहर्ष", "C. भारवि", "D. माघ"],
      studentAnswer: "A. महाकवि कालिदास",
      correctAnswer: "A. महाकवि कालिदास",
      isCorrect: true,
      explanation:
        "अभिज्ञानशाकुन्तलम् महाकवि कालिदास का विश्वप्रसिद्ध नाटक है जिसमें दुष्यन्त और शकुन्तला की प्रणय कथा का वर्णन है।",
    },
    {
      id: 6,
      question: "कादम्बरी किसकी प्रसिद्ध गद्य कृति है?",
      options: ["A. बाणभट्ट", "B. दण्डी", "C. सुबन्धु", "D. भामह"],
      studentAnswer: "A. बाणभट्ट",
      correctAnswer: "A. बाणभट्ट",
      isCorrect: true,
      explanation:
        "कादम्बरी सम्राट हर्षवर्धन के सभापण्डित बाणभट्ट द्वारा रचित संस्कृत का एक कालजयी गद्य उपन्यास है।",
    },
    {
      id: 7,
      question: "किरातार्जुनीयम् महाकाव्य के रचयिता कौन हैं?",
      options: ["A. भारवि", "B. माघ", "C. श्रीहर्ष", "D. कालिदास"],
      studentAnswer: "A. भारवि",
      correctAnswer: "A. भारवि",
      isCorrect: true,
      explanation:
        "किरातार्जुनीयम् महाकवि भारवि द्वारा रचित 18 सर्गों का महाकाव्य है, जो अपने अर्थगौरव (भारवेरर्थगौरवम्) के लिए प्रसिद्ध है।",
    },
    {
      id: 8,
      question: "शिशुपालवधम् महाकाव्य के रचयिता कौन हैं?",
      options: ["A. महाकवि माघ", "B. कालिदास", "C. भारवि", "D. भवभूति"],
      studentAnswer: "A. महाकवि माघ",
      correctAnswer: "A. महाकवि माघ",
      isCorrect: true,
      explanation:
        "शिशुपालवधम् 20 सर्गों का महाकाव्य है जिसके रचयिता महाकवि माघ हैं। माघ में कालिदास की उपमा, भारवि का अर्थगौरव तथा दण्डी का पदलालित्य तीनों गुण विद्यमान हैं।",
    },
    {
      id: 9,
      question: "उत्तररामचरितम् किसकी नाट्य रचना है?",
      options: ["A. भवभूति", "B. कालिदास", "C. भास", "D. विशाखदत्त"],
      studentAnswer: "A. भवभूति",
      correctAnswer: "A. भवभूति",
      isCorrect: true,
      explanation:
        "उत्तररामचरितम् महाकवि भवभूति का करुण रस प्रधान प्रसिद्ध संस्कृत नाटक है जिसमें श्रीराम के उत्तर जीवन की कथा है।",
    },
    {
      id: 10,
      question: "मुद्राराक्षस नाटक के रचयिता कौन हैं?",
      options: ["A. विशाखदत्त", "B. भवभूति", "C. शूद्रक", "D. भट्टनारायण"],
      studentAnswer: "A. विशाखदत्त",
      correctAnswer: "A. विशाखदत्त",
      isCorrect: true,
      explanation:
        "मुद्राराक्षस संस्कृत का ऐतिहासिक राजनीतिक नाटक है जिसकी रचना कवि विशाखदत्त ने की थी।",
    },
    {
      id: 11,
      question: "संस्कृत वर्णमाला में स्वरों (अच्) की कुल संख्या कितनी मानी गई है?",
      options: ["A. 9", "B. 13", "C. 11", "D. 33"],
      studentAnswer: "A. 9",
      correctAnswer: "A. 9",
      isCorrect: true,
      explanation:
        "पाणिनीय व्याकरण के माहेश्वर सूत्रों के अनुसार मुख्य स्वरों (अच् प्रत्याहार) की संख्या 9 (अ, इ, उ, ऋ, ऌ, ए, ओ, ऐ, औ) मानी गई है।",
    },
    {
      id: 12,
      question: "माहेश्वर सूत्रों की कुल संख्या कितनी है?",
      options: ["A. 14", "B. 12", "C. 10", "D. 16"],
      studentAnswer: "A. 14",
      correctAnswer: "A. 14",
      isCorrect: true,
      explanation:
        "भगवान शिव के डमरू से प्रकट 14 माहेश्वर सूत्र (अइउण्, ऋऌक् आदि) सम्पूर्ण संस्कृत वर्णमाला और व्याकरण का आधार हैं।",
    },
    {
      id: 13,
      question: "'देवर्षि' शब्द में कौन सी सन्धि है?",
      options: ["A. गुण सन्धि", "B. दीर्घ सन्धि", "C. वृद्धि सन्धि", "D. अयादि सन्धि"],
      studentAnswer: "A. गुण सन्धि",
      correctAnswer: "A. गुण सन्धि",
      isCorrect: true,
      explanation:
        "देव + ऋषि = देवर्षि। यहाँ 'अ' + 'ऋ' मिलकर 'अर्' बन जाता है, जो आदुगुण: सूत्र से गुण सन्धि का उदाहरण है।",
    },
    {
      id: 14,
      question: "'विद्यालय:' शब्द का सही सन्धि विच्छेद क्या होगा?",
      options: ["A. विद्या + आलय:", "B. विद् + आलय:", "C. विद्या + लय:", "D. विदा + आलय:"],
      studentAnswer: "A. विद्या + आलय:",
      correctAnswer: "A. विद्या + आलय:",
      isCorrect: true,
      explanation:
        "विद्या + आलय: = विद्यालय:। 'आ' + 'आ' मिलकर दीर्घ 'आ' बन जाता है, जो अकः सवर्णे दीर्घः सूत्र से दीर्घ सन्धि है।",
    },
    {
      id: 15,
      question: "'रामेण' रूप किस विभक्ति एवं वचन का है?",
      options: ["A. तृतीया विभक्ति, एकवचन", "B. द्वितीया विभक्ति, बहुवचन", "C. प्रथमा विभक्ति, द्विवचन", "D. चतुर्थी विभक्ति, एकवचन"],
      studentAnswer: "A. तृतीया विभक्ति, एकवचन",
      correctAnswer: "A. तृतीया विभक्ति, एकवचन",
      isCorrect: true,
      explanation:
        "राम अकारान्त पुंल्लिङ्ग शब्द का तृतीया विभक्ति एकवचन में रूप 'रामेण' बनता है (रामेण रामभ्याम् रामैः)।",
    },
    {
      id: 16,
      question: "'पीताम्बर:' में कौन सा समास है?",
      options: ["A. बहुव्रीहि समास", "B. तत्पुरुष समास", "C. द्वन्द्व समास", "D. अव्ययीभाव समास"],
      studentAnswer: "A. बहुव्रीहि समास",
      correctAnswer: "A. बहुव्रीहि समास",
      isCorrect: true,
      explanation:
        "पीतम् अम्बरम् यस्य सः (श्रीकृष्णः)। जहाँ अन्य पद की प्रधानता होती है, वहाँ बहुव्रीहि समास होता है।",
    },
    {
      id: 17,
      question: "'पठति' रूप किस लकार का है?",
      options: ["A. लट् लकार (वर्तमान काल)", "B. लृट् लकार (भविष्यत् काल)", "C. लोट् लकार (आज्ञार्थक)", "D. लङ् लकार (भूतकाल)"],
      studentAnswer: "A. लट् लकार (वर्तमान काल)",
      correctAnswer: "A. लट् लकार (वर्तमान काल)",
      isCorrect: true,
      explanation:
        "'पठ्' (पढ़ना) धातु का लट् लकार (वर्तमान काल) प्रथम पुरुष एकवचन में 'पठति' रूप सिद्ध होता है।",
    },
    {
      id: 18,
      question: "संस्कृत व्याकरण में कुल कितने लकार माने जाते हैं?",
      options: ["A. 10 लकार", "B. 5 लकार", "C. 7 लकार", "D. 12 लकार"],
      studentAnswer: "A. 10 लकार",
      correctAnswer: "A. 10 लकार",
      isCorrect: true,
      explanation:
        "संस्कृत व्याकरण में काल और अर्थ को दर्शाने के लिए कुल 10 लकार (लट्, लङ्, लृट्, लोट्, विधिलिङ् आदि) माने गए हैं।",
    },
    {
      id: 19,
      question: "'गत्वा' पद में कौन सा प्रत्यय प्रयुक्त हुआ है?",
      options: ["A. क्त्वा प्रत्यय", "B. तुमुन् प्रत्यय", "C. ल्यप् प्रत्यय", "D. शतृ प्रत्यय"],
      studentAnswer: "A. क्त्वा प्रत्यय",
      correctAnswer: "A. क्त्वा प्रत्यय",
      isCorrect: true,
      explanation:
        "गम धातु + क्त्वा प्रत्यय = गत्वा (जाकर)। समान कर्तृक क्रियाओं में पूर्वकालिक क्रिया दर्शाने के लिए क्त्वा प्रत्यय का प्रयोग होता है।",
    },
    {
      id: 20,
      question: "'उपसर्ग' संस्कृत व्याकरण में कहाँ प्रयुक्त होते हैं?",
      options: ["A. धातु या शब्द के पूर्व में", "B. धातु के अन्त में", "C. वाक्य के मध्य में", "D. पद के पश्चात्"],
      studentAnswer: "A. धातु या शब्द के पूर्व में",
      correctAnswer: "A. धातु या शब्द के पूर्व में",
      isCorrect: true,
      explanation:
        "'उपसर्गाः क्रियायोगे' सूत्रानुसार संस्कृत में प्र, परा, अप, सम् आदि 22 उपसर्ग धातुओं अथवा शब्दों के पूर्व जुड़कर उनके अर्थ को परिवर्तित कर देते हैं।",
    },
  ];

  const currentSol = solutionData[activeQIndex] || solutionData[0];

  return (
    <div className="container py-4" style={{ maxWidth: "860px" }}>
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h2 className="fw-bold m-0">Answer & Detailed Solutions</h2>
          <p className="text-muted small m-0">Sanskrit Mock Test – 01</p>
        </div>
        <button className="saras-btn-outline btn-sm" onClick={() => handleNav("result")}>
          Back to Result
        </button>
      </div>

      <div className="saras-card mb-4">
        <div className="d-flex justify-content-between align-items-center border-bottom pb-3 mb-3">
          <div className="d-flex align-items-center gap-2">
            <span className="fw-bold">Question {currentSol.id} of {solutionData.length}</span>
            <span
              className={`badge ${
                currentSol.isCorrect ? "bg-success" : "bg-danger"
              }`}
            >
              {currentSol.isCorrect ? "Correct" : "Wrong"}
            </span>
          </div>

          <div className="d-flex gap-2">
            <button
              className="btn btn-outline-secondary btn-sm"
              disabled={activeQIndex === 0}
              onClick={() => setActiveQIndex((prev) => Math.max(0, prev - 1))}
            >
              <i className="fa-solid fa-chevron-left"></i> Previous
            </button>
            <button
              className="btn btn-outline-secondary btn-sm"
              disabled={activeQIndex === solutionData.length - 1}
              onClick={() => setActiveQIndex((prev) => Math.min(solutionData.length - 1, prev + 1))}
            >
              Next <i className="fa-solid fa-chevron-right"></i>
            </button>
          </div>
        </div>

        {/* Question Text */}
        <h4 className="fw-bold fs-5 mb-4">{currentSol.question}</h4>

        {/* Option Statuses */}
        <div className="mb-4">
          <div className="p-3 rounded-3 mb-2 border" style={{ background: "#FBF4EA" }}>
            <span className="text-muted small d-block mb-1">Your Answer:</span>
            <span className={`fw-bold ${currentSol.isCorrect ? "text-success" : "text-danger"}`}>
              {currentSol.studentAnswer}
            </span>
          </div>

          <div className="p-3 rounded-3 mb-3 border bg-light">
            <span className="text-muted small d-block mb-1">Correct Answer:</span>
            <span className="fw-bold text-success">{currentSol.correctAnswer}</span>
          </div>
        </div>

        {/* Explanation */}
        <div className="p-4 rounded-3 border mb-3" style={{ background: "#fcf8f3" }}>
          <h5 className="fw-bold fs-6 mb-2" style={{ color: "#DE9443" }}>
            <i className="fa-solid fa-lightbulb me-2"></i> Explanation:
          </h5>
          <p className="text-secondary leading-relaxed mb-3">{currentSol.explanation}</p>

          {(currentSol as { image?: string }).image && (
            <div className="rounded-3 overflow-hidden" style={{ maxHeight: "200px" }}>
              <Image
                src={(currentSol as { image?: string }).image!}
                alt="Explanation Diagram"
                width={700}
                height={200}
                className="w-100 h-auto"
                style={{ objectFit: "cover", maxHeight: "200px" }}
              />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
