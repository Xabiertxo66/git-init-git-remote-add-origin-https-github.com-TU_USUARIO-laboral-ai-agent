import React, { useState, useRef, useEffect } from "react";
import {
  FileText,
  Upload,
  Download,
  Search,
  CheckCircle,
  Scale,
  BookOpen,
  Gavel,
  MessageSquare,
  BarChart3,
  UserX,
  Shield,
  Bot,
  Send
} from "lucide-react";

// Hook de anonimización
const useAnonymization = () => {
  const [progress, setProgress] = useState(0);
  const [isProcessing, setIsProcessing] = useState(false);
  const [result, setResult] = useState("");

  const regexMap = {
    dni: { pattern: /\b\d{8}[A-Z]\b/g, token: "[DNI]" },
    phone: { pattern: /\b(6|7|9)\d{8}\b/g, token: "[TEL]" },
    email: {
      pattern: /\b[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}\b/gi,
      token: "[EMAIL]"
    },
    names: {
      pattern: /\b([A-ZÁÉÍÓÚÑ][a-záéíóúñ]+){1,2}\b/g,
      token: "[NOMBRE]"
    },
    companies: { pattern: /\b(SL|SA|SLL|Coop)\b/g, token: "[EMPRESA]" }
  };

  const anonymize = async (text, settings) => {
    setIsProcessing(true);
    setProgress(0);
    let anonymized = text;

    for (const key of Object.keys(settings)) {
      if (settings[key] && regexMap[key]) {
        anonymized = anonymized.replace(
          regexMap[key].pattern,
          regexMap[key].token
        );
      }
    }

    setTimeout(() => {
      setResult(anonymized);
      setProgress(100);
      setIsProcessing(false);
    }, 1500);
  };

  return { progress, isProcessing, result, anonymize };
};

const LegalAISystem = () => {
  const [activeTab, setActiveTab] = useState("dashboard");
  const [chatMessages, setChatMessages] = useState([]);
  const [chatInput, setChatInput] = useState("");
  const chatEndRef = useRef(null);

  // Configuración anonimización
  const { progress, isProcessing, result, anonymize } = useAnonymization();
  const [anonymizationSettings, setAnonymizationSettings] = useState({
    dni: true,
    phone: true,
    email: true,
    names: true,
    companies: true
  });

  // Documentos legales subidos
  const [knowledgeBase, setKnowledgeBase] = useState([]);

  const handleUpload = (e) => {
    const files = Array.from(e.target.files);
    const newDocs = files.map((file) => ({
      name: file.name,
      size: file.size,
      uploadedAt: new Date().toLocaleString()
    }));
    setKnowledgeBase((prev) => [...prev, ...newDocs]);
  };

  // Simulación de respuesta legal laboralista
  const handleSendChat = () => {
    if (!chatInput.trim()) return;
    const userMessage = { role: "user", text: chatInput };
    setChatMessages((prev) => [...prev, userMessage]);
    setChatInput("");

    setTimeout(() => {
      let reply = "";
      if (chatInput.toLowerCase().includes("despido")) {
        reply =
          "En materia de despidos, el Estatuto de los Trabajadores (art. 54 y 55) regula las causas y el procedimiento. Si no se cumplen, el despido puede ser improcedente.";
      } else if (chatInput.toLowerCase().includes("sancion")) {
        reply =
          "Las sanciones disciplinarias deben respetar el principio de proporcionalidad y el convenio colectivo aplicable (ET art. 58).";
      } else if (chatInput.toLowerCase().includes("vacaciones")) {
        reply =
          "El derecho a vacaciones está regulado en el art. 38 ET: mínimo 30 días naturales al año, no sustituibles por compensación económica salvo extinción de contrato.";
      } else {
        reply =
          "Puedo ayudarte en temas de despidos, sanciones, convenios, vacaciones, Seguridad Social y más. ¿Sobre qué aspecto laboral necesitas orientación?";
      }

      const botMessage = { role: "bot", text: reply };
      setChatMessages((prev) => [...prev, botMessage]);
    }, 1000);
  };

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [chatMessages]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center gap-3">
              <div className="bg-blue-600 p-2 rounded-lg">
                <Scale className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-gray-900">LegalAI Laboral</h1>
                <p className="text-sm text-gray-600">
                  Agente Experto en Derecho Laboral Español
                </p>
              </div>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        {/* Navigation */}
        <div className="bg-white rounded-lg shadow-sm mb-6">
          <div className="flex border-b overflow-x-auto">
            {[
              { id: "dashboard", label: "Dashboard", icon: <BarChart3 className="w-4 h-4" /> },
              { id: "anonymize", label: "Anonimización", icon: <UserX className="w-4 h-4" /> },
              { id: "chat", label: "Consultor Laboral", icon: <MessageSquare className="w-4 h-4" /> },
              { id: "knowledge", label: "Base Jurídica", icon: <BookOpen className="w-4 h-4" /> }
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 px-6 py-4 font-medium transition-colors whitespace-nowrap ${activeTab === tab.id
                    ? "border-b-2 border-blue-600 text-blue-600 bg-blue-50"
                    : "text-gray-600 hover:text-gray-800 hover:bg-gray-50"
                  }`}
              >
                {tab.icon}
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Dashboard */}
        {activeTab === "dashboard" && (
          <div className="bg-white p-6 rounded-lg shadow-sm">
            <h2 className="text-2xl font-semibold mb-4">📊 Panel Laboral</h2>
            <p className="text-gray-600">
              Bienvenido. Aquí puedes gestionar casos, anonimizar documentos y
              consultar dudas legales laborales.
            </p>
          </div>
        )}

        {/* Anonymization */}
        {activeTab === "anonymize" && (
          <div className="bg-white p-6 rounded-lg shadow-sm space-y-4">
            <h2 className="text-2xl font-semibold mb-4">🔒 Anonimización</h2>

            <textarea
              placeholder="Pega aquí el texto del documento laboral..."
              className="w-full p-3 border rounded-lg text-sm"
              rows={8}
              onChange={(e) => anonymize(e.target.value, anonymizationSettings)}
            />

            {isProcessing && <p>Procesando... {progress}%</p>}

            {result && (
              <div className="bg-gray-50 p-3 rounded-lg">
                <h3 className="font-medium mb-2">Resultado:</h3>
                <pre className="whitespace-pre-wrap text-sm font-mono">
                  {result}
                </pre>
              </div>
            )}
          </div>
        )}

        {/* Chat */}
        {activeTab === "chat" && (
          <div className="bg-white p-6 rounded-lg shadow-sm flex flex-col h-[70vh]">
            <div className="flex-1 overflow-y-auto space-y-3 mb-4">
              {chatMessages.map((msg, idx) => (
                <div
                  key={idx}
                  className={`p-3 rounded-lg max-w-lg ${msg.role === "user"
                      ? "bg-blue-100 ml-auto"
                      : "bg-gray-100"
                    }`}
                >
                  {msg.text}
                </div>
              ))}
              <div ref={chatEndRef}></div>
            </div>
            <div className="flex gap-2">
              <input
                value={chatInput}
                onChange={(e) => setChatInput(e.target.value)}
                placeholder="Escribe tu consulta laboral..."
                className="flex-1 border rounded-lg p-2"
              />
              <button
                onClick={handleSendChat}
                className="bg-blue-600 text-white px-4 py-2 rounded-lg flex items-center gap-2"
              >
                <Send className="w-4 h-4" />
                Enviar
              </button>
            </div>
          </div>
        )}

        {/* Base Jurídica */}
        {activeTab === "knowledge" && (
          <div className="bg-white p-6 rounded-lg shadow-sm space-y-4">
            <h2 className="text-2xl font-semibold mb-4">📚 Base Jurídica</h2>

            <div className="mb-4">
              <label className="block font-medium mb-2">Subir leyes, libros o sentencias:</label>
              <input
                type="file"
                multiple
                onChange={handleUpload}
                className="block w-full text-sm text-gray-600"
              />
            </div>

            {knowledgeBase.length > 0 && (
              <div>
                <h3 className="font-medium mb-2">📂 Documentos cargados:</h3>
                <ul className="list-disc list-inside text-gray-700 space-y-1">
                  {knowledgeBase.map((doc, idx) => (
                    <li key={idx}>
                      {doc.name} — {(doc.size / 1024).toFixed(1)} KB — Subido el {doc.uploadedAt}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <ul className="list-disc list-inside text-gray-700 space-y-2 mt-6">
              <li>
                <strong>Estatuto de los Trabajadores:</strong> Arts. 38, 54, 55,
                58
              </li>
              <li>
                <strong>Ley Reguladora de la Jurisdicción Social (LJS)</strong>
              </li>
              <li>
                <strong>Convenios Colectivos aplicables</strong>
              </li>
              <li>
                <strong>RGPD y LOPDGDD:</strong> protección de datos en ámbito
                laboral
              </li>
            </ul>
          </div>
        )}
      </div>
    </div>
  );
};

export default LegalAISystem;
