"use client";

import React, { useState, useEffect } from 'react';
import { 
  Sparkles, Zap, Target, ExternalLink, Copy, Layers, 
  Briefcase, Code, Calculator, Scale, UserCheck, Video, Save, Trash2, History, ChevronDown
} from 'lucide-react';

// 데이터 타입 정의
interface SavedHistory {
  id: number;
  domain: string;
  input: string;
  prompt: string;
  date: string;
}

export default function Home() {
  const [input, setInput] = useState<string>("");
  const [tone, setTone] = useState<number>(50);
  const [domain, setDomain] = useState<string>("마케팅");
  const [structure, setStructure] = useState<string>(""); 
  const [finalPrompt, setFinalPrompt] = useState<string>("");
  const [history, setHistory] = useState<SavedHistory[]>([]);

  // 6대 분야 및 구조 데이터
  const structuresByDomain: { [key: string]: string[] } = {
    "마케팅": ["PAS (문제해결)", "AIDA (욕구자극)", "4P (제품분석)"],
    "IT/개발": ["User Story (기획)", "Code Review (검수)", "System Design (설계)"],
    "회계/재무": ["Variance (차이분석)", "Audit (감사추적)", "Tax Report (세무보고)"],
    "법률/행정": ["IRAC (법률검토)", "Contract (계약검토)", "Policy (규정수립)"],
    "커리어": ["STAR (경험정리)", "Resume (문장교정)", "Interview (면접대비)"],
    "콘텐츠": ["Hooking (시선집중)", "Script (대본설계)", "Viral (확산전략)"]
  };

  // 초기 로드 및 분야 변경 시 처리
  useEffect(() => {
    const saved = localStorage.getItem('prompt_history');
    if (saved) setHistory(JSON.parse(saved));
    setStructure(structuresByDomain[domain][0]);
  }, [domain]);

  // 이력 저장 로직
  useEffect(() => {
    localStorage.setItem('prompt_history', JSON.stringify(history));
  }, [history]);

  // 분야별 아이콘 매칭
  const getDomainIcon = (d: string) => {
    switch (d) {
      case "마케팅": return <Briefcase size={18} />;
      case "IT/개발": return <Code size={18} />;
      case "회계/재무": return <Calculator size={18} />;
      case "법률/행정": return <Scale size={18} />;
      case "커리어": return <UserCheck size={18} />;
      case "콘텐츠": return <Video size={18} />;
      default: return <Sparkles size={18} />;
    }
  };

  const generatePrompt = () => {
    if (!input) return;
    let toneText = tone > 70 ? "유연하고 소통 중심적인 말투" : tone < 30 ? "엄격하고 데이터 중심적인 말투" : "표준적인 비즈니스 말투";
    const domainRules: { [key: string]: string } = {
      "마케팅": "소비자의 심리적 트리거를 자극하고 구매 전환을 유도하는",
      "IT/개발": "기술적 무결성, 확장성 및 클린 코딩 원칙을 준수하는",
      "회계/재무": "숫자의 정확성, 감사 추적 가능성 및 재무 규정을 준수하는",
      "법률/행정": "논리적 엄밀성, 법적 근거 및 리스크 방지를 최우선으로 하는",
      "커리어": "개인의 역량이 성과 중심으로 돋보이게 하는 구체적인",
      "콘텐츠": "시청자의 이탈을 막고 공유와 반응을 이끌어내는 감각적인"
    };

    const assembled = `너는 20년 경력의 [${domain}] 분야 수석 전문가야.\n\n[핵심 주제]: ${input}\n[적용 구조]: ${structure}\n[전문가 가이드라인]: ${domainRules[domain]} 방식으로 내용을 전개해줘.\n[톤앤매너]: ${toneText}\n\n위 조건들을 엄격히 준수하여 바로 실무에 적용 가능한 수준의 결과물을 출력해.`;
    setFinalPrompt(assembled);
  };

  useEffect(() => { generatePrompt(); }, [tone, domain, input, structure]);

  const saveToHistory = () => {
    if (!input || !finalPrompt) return;
    const newEntry: SavedHistory = {
      id: Date.now(),
      domain,
      input,
      prompt: finalPrompt,
      date: new Date().toLocaleString()
    };
    setHistory([newEntry, ...history]);
    alert("나의 보관함에 저장되었습니다!");
  };

  const deleteHistory = (id: number) => {
    if(confirm("정말 삭제하시겠습니까?")) {
      setHistory(history.filter(item => item.id !== id));
    }
  };

  const sendToChatGPT = () => {
    window.open(`https://chatgpt.com/?q=${encodeURIComponent(finalPrompt)}`, '_blank');
  };

  return (
    <div className="min-h-screen bg-[#0f1115] text-white p-6 md:p-12 font-sans flex flex-col items-center">
      <div className="max-w-4xl w-full space-y-10">
        
        {/* 헤더 */}
        <header className="flex flex-col md:flex-row items-center justify-between gap-6 border-b border-white/10 pb-8">
          <div className="flex items-center gap-3">
            <Zap fill="#6366f1" className="text-indigo-500" size={32} />
            <h1 className="text-3xl font-black tracking-tighter italic">PROMPT MASTER <span className="text-indigo-500">PRO</span></h1>
          </div>
          <div className="flex flex-wrap justify-center gap-2">
            {Object.keys(structuresByDomain).map(d => (
              <button 
                key={d} 
                onClick={() => setDomain(d)} 
                className={`px-4 py-2 rounded-full text-[11px] font-black transition-all border ${domain === d ? 'bg-indigo-600 border-indigo-400 text-white shadow-lg' : 'bg-[#1c1f26] border-white/5 text-gray-500 hover:text-gray-300'}`}
              >
                {d}
              </button>
            ))}
          </div>
        </header>

        {/* 입력 및 설정 섹션 */}
        <div className="bg-[#1c1f26] p-8 md:p-10 rounded-[40px] border border-white/5 shadow-2xl space-y-8">
          <div className="space-y-4">
            <label className="text-xs font-black text-indigo-400 uppercase tracking-widest flex items-center gap-2 font-bold">
              {getDomainIcon(domain)} {domain} 프로젝트 정보 입력
            </label>
            <textarea 
              rows={3}
              className="w-full bg-[#0f1115] border-2 border-white/5 p-6 rounded-3xl outline-none focus:border-indigo-500 text-xl font-bold transition-all text-white shadow-inner resize-none"
              placeholder={`${domain} 관련 내용을 입력하세요...`}
              value={input}
              onChange={(e) => setInput(e.target.value)}
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-4">
              <label className="text-xs font-black text-gray-400 uppercase tracking-widest font-bold">최적화 구조 선택</label>
              <div className="relative">
                <select 
                  className="w-full bg-[#2a2f3a] border-2 border-indigo-500/20 p-5 rounded-2xl outline-none text-md font-black text-white appearance-none cursor-pointer hover:border-indigo-500 transition-all"
                  value={structure}
                  onChange={(e) => setStructure(e.target.value)}
                >
                  {structuresByDomain[domain].map(s => (
                    <option key={s} value={s}>{s}</option>
                  ))}
                </select>
                <ChevronDown className="absolute right-5 top-6 text-indigo-400" size={20} />
              </div>
            </div>

            <div className="bg-[#0f1115] p-6 rounded-3xl border border-white/5 flex flex-col justify-center shadow-inner">
              <label className="text-xs font-black text-gray-400 uppercase tracking-widest mb-6 text-center font-bold">전달 스타일 조절</label>
              <input 
                type="range" 
                className="w-full accent-indigo-500 h-2 bg-gray-800 rounded-lg cursor-pointer" 
                value={tone} 
                onChange={(e) => setTone(Number(e.target.value))} 
              />
              <div className="flex justify-between mt-4 text-[10px] font-black tracking-tighter">
                <div className="text-indigo-400 text-center">신중하고<br/>데이터 중심</div>
                <div className="text-pink-500 text-center">유연하고<br/>소통 중심</div>
              </div>
            </div>
          </div>
        </div>

        {/* 결과창 */}
        {input && (
          <div className="bg-[#1c1f26] p-8 rounded-[40px] border-2 border-indigo-500/20 space-y-6 animate-in fade-in zoom-in-95 duration-500 shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 left-0 w-1.5 h-full bg-indigo-500"></div>
            <div className="flex items-center justify-between">
              <div className="text-[11px] font-black text-indigo-400 uppercase tracking-widest flex items-center gap-2">
                <Target size={16} /> Generated Prompt
              </div>
              <button 
                onClick={() => { navigator.clipboard.writeText(finalPrompt); alert("복사되었습니다!"); }}
                className="text-gray-500 hover:text-white transition-colors"
              >
                <Copy size={20} />
              </button>
            </div>
            <div className="bg-black/40 p-6 rounded-2xl border border-white/5 font-mono text-[14px] text-gray-300 leading-relaxed whitespace-pre-wrap shadow-inner">
              {finalPrompt}
            </div>
            <div className="flex flex-col md:flex-row gap-4">
              <button 
                onClick={saveToHistory}
                className="flex-1 bg-emerald-600 hover:bg-emerald-500 p-5 rounded-2xl font-black text-sm flex items-center justify-center gap-2 transition-all active:scale-95 shadow-lg shadow-emerald-500/20"
              >
                <Save size={20} /> 보관함에 저장
              </button>
              <button 
                onClick={sendToChatGPT}
                className="flex-[2] bg-indigo-600 hover:bg-indigo-500 p-5 rounded-2xl font-black text-sm flex items-center justify-center gap-2 transition-all active:scale-95 shadow-lg shadow-indigo-500/40"
              >
                <ExternalLink size={20} /> ChatGPT에서 실행
              </button>
            </div>
          </div>
        )}

        {/* 보관함 히스토리 */}
        <div className="w-full space-y-6 pt-10">
          <h2 className="text-xl font-black flex items-center gap-2 text-gray-400 italic">
            <History size={24} /> MY HISTORY
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {history.length === 0 ? (
              <div className="col-span-full py-20 text-center border-2 border-dashed border-white/5 rounded-[40px] text-gray-600 font-bold uppercase tracking-widest">
                No History Found
              </div>
            ) : (
              history.map((item) => (
                <div key={item.id} className="bg-[#1c1f26] p-6 rounded-3xl border border-white/5 hover:border-indigo-500/50 transition-all group">
                  <div className="flex justify-between items-start mb-4">
                    <span className="bg-indigo-500 text-white text-[9px] font-black px-3 py-1 rounded-full uppercase tracking-widest">{item.domain}</span>
                    <button onClick={() => deleteHistory(item.id)} className="text-gray-700 hover:text-red-500 transition-colors"><Trash2 size={16} /></button>
                  </div>
                  <h3 className="font-bold text-gray-200 line-clamp-1 mb-2 text-md leading-tight">{item.input}</h3>
                  <p className="text-[10px] text-gray-600 font-mono mb-4">{item.date}</p>
                  <button 
                    onClick={() => { setInput(item.input); setDomain(item.domain); window.scrollTo({top:0, behavior:'smooth'}); }} 
                    className="w-full py-4 bg-white/5 hover:bg-indigo-600 rounded-2xl text-[11px] font-black transition-all"
                  >
                    이력 불러오기
                  </button>
                </div>
              ))
            )}
          </div>
        </div>

      </div>
    </div>
  );
}