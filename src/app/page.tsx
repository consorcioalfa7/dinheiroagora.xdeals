'use client'

import React, { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { 
  Zap, 
  CheckCircle, 
  ArrowRight, 
  CreditCard, 
  Lock,
  ChevronRight,
  Users,
  Share2,
  DollarSign,
  Star,
  X,
  Target,
  Briefcase,
  Sparkles,
  MessageSquare,
  Wand2,
  Loader2,
  CheckCheck,
  Menu,
  Phone
} from 'lucide-react'

// Types
type ViewType = 'home' | 'checkout' | 'success'

interface Plan {
  invest: number
  return: number
  promo?: boolean
  affiliate?: boolean
}

interface FormData {
  nome: string
  cpf: string
  contato: string
  chavePix: string
  recomendadoPor: string
}

export default function Home() {
  const [view, setView] = useState<ViewType>('home')
  const [selectedPlan, setSelectedPlan] = useState<Plan | null>(null)
  const [showAffiliateModal, setShowAffiliateModal] = useState(false)
  const [affiliateId] = useState(Math.floor(100000 + Math.random() * 900000))
  const [showMobileMenu, setShowMobileMenu] = useState(false)
  
  // AI States
  const [aiLoading, setAiLoading] = useState(false)
  const [aiResponse, setAiResponse] = useState('')
  const [showAiChat, setShowAiChat] = useState(false)
  const [userQuery, setUserQuery] = useState('')

  const [formData, setFormData] = useState<FormData>({
    nome: '',
    cpf: '',
    contato: '',
    chavePix: '',
    recomendadoPor: ''
  })

  const plans: Plan[] = [
    { invest: 80, return: 800, promo: true, affiliate: false },
    { invest: 100, return: 1000, affiliate: true },
    { invest: 200, return: 2000, affiliate: true },
    { invest: 250, return: 2500, affiliate: true },
    { invest: 300, return: 3000, affiliate: true },
    { invest: 350, return: 3500, affiliate: true },
    { invest: 400, return: 4000, affiliate: true },
    { invest: 450, return: 4500, affiliate: true },
    { invest: 500, return: 5000, affiliate: true },
  ]

  useEffect(() => {
    const params = new URLSearchParams(window.location.search)
    const ref = params.get('ref')
    const affiliate = params.get('affiliate')
    if (ref) {
      setFormData(prev => ({ ...prev, recomendadoPor: ref }))
    }
    if (affiliate === 'true') {
      setShowAffiliateModal(true)
    }
  }, [])

  // AI Integration
  const callAI = async (prompt: string, systemInstruction: string) => {
    setAiLoading(true)
    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: prompt,
          history: [],
          systemPrompt: systemInstruction
        })
      })
      const result = await response.json()
      setAiResponse(result.response || 'Tente novamente em instantes.')
    } catch {
      setAiResponse('Tente novamente em instantes.')
    } finally {
      setAiLoading(false)
    }
  }

  const handleAskConsultant = (e: React.FormEvent) => {
    e.preventDefault()
    if (!userQuery.trim()) return
    const systemPrompt = `Você é o Consultor da DINHEIRO AGORA. Ajude o usuário a entender os planos. Seja breve, persuasivo e use emojis. Foque no Pacote Teste de R$ 80.`
    callAI(userQuery, systemPrompt)
  }

  const handleGenerateStrategy = () => {
    const prompt = 'Gere 3 frases curtas e persuasivas para compartilhar link de afiliado no WhatsApp. Use emojis.'
    const systemPrompt = 'Especialista em marketing para afiliados. Crie frases que convertem.'
    callAI(prompt, systemPrompt)
  }

  const handleSelectPlan = (plan: Plan) => {
    setSelectedPlan(plan)
    setView('checkout')
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const handleCheckoutSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!selectedPlan) return
    window.open(`https://pix.xdeals.online/${selectedPlan.invest}`, '_blank')
    setView('success')
  }

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text)
  }

  // Affiliate Modal
  const AffiliateModal = () => (
    <div className="fixed inset-0 z-[100] flex items-end sm:items-center justify-center bg-black/70 backdrop-blur-md animate-in fade-in duration-300">
      <div className="bg-white rounded-t-3xl sm:rounded-3xl w-full sm:max-w-lg max-h-[90vh] overflow-y-auto shadow-2xl animate-in slide-in-from-bottom sm:zoom-in-95 duration-300">
        <div className="bg-gradient-to-r from-blue-700 to-indigo-900 p-6 sm:p-8 text-white relative">
          <button 
            onClick={() => { setShowAffiliateModal(false); setAiResponse(''); }}
            className="absolute top-4 right-4 p-2 bg-black/20 hover:bg-black/40 rounded-full transition-colors touch-manipulation"
            aria-label="Fechar"
          >
            <X size={20} />
          </button>
          <div className="bg-white/20 w-12 h-12 rounded-2xl flex items-center justify-center mb-4">
            <Briefcase size={24} />
          </div>
          <h2 className="text-2xl sm:text-3xl font-black leading-tight">Seja o seu próprio patrão</h2>
          <p className="text-blue-100 mt-2 opacity-90 text-sm sm:text-base">Ganhe 20% de cada indicado.</p>
        </div>
        
        <div className="p-6 sm:p-8 space-y-5">
          <div className="flex gap-4 p-4 bg-blue-50 rounded-2xl border border-blue-100">
            <div className="flex-1 text-center">
              <p className="text-[10px] text-blue-600 font-black uppercase tracking-widest mb-1">Comissão</p>
              <p className="text-2xl font-black text-blue-900">20%</p>
            </div>
            <div className="w-[1px] bg-blue-200"></div>
            <div className="flex-1 text-center">
              <p className="text-[10px] text-blue-600 font-black uppercase tracking-widest mb-1">Seu ID</p>
              <p className="text-2xl font-black text-blue-900">#{affiliateId}</p>
            </div>
          </div>

          <div className="space-y-3">
            <div className="flex items-center justify-between flex-wrap gap-2">
              <label className="text-sm font-bold text-slate-700 flex items-center gap-2">
                <Share2 size={16} className="text-blue-600" /> Seu Link
              </label>
              <button 
                onClick={handleGenerateStrategy}
                disabled={aiLoading}
                className="text-[10px] font-black bg-indigo-100 text-indigo-700 px-3 py-2 rounded-full flex items-center gap-1 hover:bg-indigo-200 transition-colors disabled:opacity-50 touch-manipulation"
              >
                {aiLoading ? <Loader2 className="animate-spin" size={12} /> : <Wand2 size={12} />}
                GERAR ESTRATÉGIA ✨
              </button>
            </div>
            
            {aiResponse && (
              <div className="bg-indigo-50 p-4 rounded-2xl border border-indigo-100 text-xs text-indigo-900">
                <p className="font-bold mb-2 flex items-center gap-1">Dicas ✨</p>
                <p className="whitespace-pre-wrap leading-relaxed">{aiResponse}</p>
              </div>
            )}

            <div className="flex flex-col gap-2">
              <div className="bg-slate-100 rounded-xl px-4 py-3 text-xs sm:text-sm font-mono text-slate-600 border border-slate-200 break-all text-center">
                {`dinheiroagora.xdeals.online?ref=${affiliateId}`}
              </div>
              <button 
                onClick={() => copyToClipboard(`dinheiroagora.xdeals.online?ref=${affiliateId}`)}
                className="w-full bg-blue-600 text-white py-4 rounded-xl font-black hover:bg-blue-700 transition-all flex items-center justify-center gap-2 active:scale-95 shadow-lg shadow-blue-200 touch-manipulation"
              >
                COPIAR LINK
              </button>
            </div>
          </div>

          <div className="bg-green-50 p-4 rounded-2xl border border-green-100 text-xs text-green-900 font-medium">
             Indicado recebe R$ 3.000 → Você recebe R$ 600
          </div>

          <button 
            onClick={() => { setShowAffiliateModal(false); setAiResponse(''); }}
            className="w-full bg-slate-900 text-white font-bold py-4 rounded-2xl hover:bg-slate-800 transition-all touch-manipulation"
          >
            ENTENDI
          </button>
        </div>
      </div>
    </div>
  )

  // AI Chat Drawer
  const AIChatDrawer = () => (
    <>
      {showAiChat && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in">
          <div className="bg-white rounded-3xl w-full max-w-lg shadow-2xl overflow-hidden animate-in zoom-in-95 max-h-[85vh] flex flex-col">
            <div className="bg-indigo-700 p-5 text-white flex justify-between items-center flex-shrink-0">
              <div className="flex items-center gap-3">
                <Sparkles size={22} />
                <h3 className="font-black uppercase tracking-widest text-xs sm:text-sm">Consultor IA ✨</h3>
              </div>
              <button 
                onClick={() => setShowAiChat(false)} 
                className="hover:rotate-90 transition-transform p-2 touch-manipulation"
                aria-label="Fechar"
              >
                <X size={20} />
              </button>
            </div>
            <div className="p-5 flex flex-col flex-1 overflow-hidden">
              <div className="bg-slate-50 min-h-[150px] max-h-[250px] overflow-y-auto rounded-2xl p-4 border border-slate-100 mb-4 text-sm flex-shrink-0">
                {aiLoading ? (
                  <div className="flex flex-col items-center justify-center h-full gap-3 text-slate-400">
                    <Loader2 className="animate-spin text-indigo-600" size={28} />
                    <p className="font-bold animate-pulse uppercase text-[10px] tracking-widest">Analisando...</p>
                  </div>
                ) : aiResponse ? (
                  <div className="animate-in fade-in">
                    <p className="font-bold text-indigo-700 mb-2">Resposta ✨</p>
                    <p className="text-slate-700 leading-relaxed whitespace-pre-wrap">{aiResponse}</p>
                  </div>
                ) : (
                  <div className="text-slate-400 text-center py-6">
                    <MessageSquare size={32} className="mx-auto mb-3 opacity-20" />
                    <p className="text-sm">Como posso ajudar você a lucrar hoje?</p>
                  </div>
                )}
              </div>
              <form onSubmit={handleAskConsultant} className="flex gap-2 flex-shrink-0">
                <input 
                  type="text"
                  placeholder="Como lucrar hoje?"
                  className="flex-1 bg-slate-100 rounded-xl px-4 py-3 text-sm font-bold focus:ring-2 focus:ring-indigo-600 outline-none touch-manipulation"
                  value={userQuery}
                  onChange={(e) => setUserQuery(e.target.value)}
                />
                <button 
                  type="submit" 
                  className="bg-indigo-600 text-white p-3 sm:p-4 rounded-xl hover:bg-indigo-700 transition-colors shadow-lg shadow-indigo-200 touch-manipulation flex-shrink-0"
                  aria-label="Enviar"
                >
                  <ArrowRight size={20} />
                </button>
              </form>
            </div>
          </div>
        </div>
      )}
    </>
  )

  // Home View
  const renderHome = () => (
    <main className="flex flex-col animate-in fade-in duration-700 overflow-x-hidden min-h-screen">
      <style>{`
        @keyframes custom-pulse {
          0% { transform: scale(1); box-shadow: 0 0 0 0 rgba(37, 99, 235, 0.7); }
          50% { transform: scale(1.02); box-shadow: 0 0 15px 5px rgba(37, 99, 235, 0); }
          100% { transform: scale(1); box-shadow: 0 0 0 0 rgba(37, 99, 235, 0); }
        }
        .animate-affiliate {
          animation: custom-pulse 2s infinite ease-in-out;
        }
        .shine-effect { position: relative; overflow: hidden; }
        .shine-effect::after {
          content: ""; position: absolute; top: -50%; left: -50%; width: 200%; height: 200%;
          background: linear-gradient(to bottom right, rgba(255, 255, 255, 0) 0%, rgba(255, 255, 255, 0.1) 50%, rgba(255, 255, 255, 0) 100%);
          transform: rotate(45deg); transition: all 0.5s; opacity: 0;
        }
        .shine-effect:hover::after { left: 100%; top: 100%; opacity: 1; }
        .touch-manipulation { touch-action: manipulation; }
      `}</style>

      {/* Navbar - Mobile Optimized */}
      <nav className="fixed top-0 left-0 right-0 z-[60] px-3 sm:px-4 py-3 sm:py-4 flex justify-between items-center transition-all max-w-7xl mx-auto bg-slate-950/80 backdrop-blur-md">
        <div className="bg-slate-900/60 backdrop-blur border border-white/10 px-3 py-2 rounded-xl flex items-center gap-2 shadow-xl">
          <div className="bg-green-500 p-1.5 rounded-lg">
            <DollarSign className="text-white" size={16} />
          </div>
          <span className="font-black text-white tracking-tighter text-xs sm:text-sm">DINHEIROAGORA</span>
        </div>
        
        {/* Desktop Button */}
        <button 
          onClick={() => setShowAffiliateModal(true)}
          className="hidden sm:flex animate-affiliate bg-blue-600 text-white px-4 py-3 rounded-2xl text-xs font-black items-center gap-2 shadow-xl transition-all active:scale-95 border-2 border-blue-400 touch-manipulation"
        >
          <Users size={16} />
          <span>TRABALHE CONOSCO</span>
        </button>
        
        {/* Mobile Menu Button */}
        <button 
          onClick={() => setShowMobileMenu(!showMobileMenu)}
          className="sm:hidden bg-white/10 text-white p-3 rounded-xl touch-manipulation"
          aria-label="Menu"
        >
          <Menu size={20} />
        </button>
      </nav>

      {/* Mobile Menu Dropdown */}
      {showMobileMenu && (
        <div className="fixed top-16 right-3 z-[55] bg-slate-900 rounded-2xl shadow-2xl p-4 animate-in zoom-in-95 sm:hidden">
          <div className="flex flex-col gap-3">
            <button 
              onClick={() => { setShowAffiliateModal(true); setShowMobileMenu(false); }}
              className="bg-blue-600 text-white px-4 py-3 rounded-xl text-xs font-black flex items-center gap-2 touch-manipulation"
            >
              <Users size={16} />
              TRABALHE CONOSCO
            </button>
            <button 
              onClick={() => { setShowAiChat(true); setShowMobileMenu(false); }}
              className="bg-indigo-600 text-white px-4 py-3 rounded-xl text-xs font-black flex items-center gap-2 touch-manipulation"
            >
              <Sparkles size={16} />
              CONSULTOR IA
            </button>
          </div>
        </div>
      )}

      {/* Hero Section - Mobile Optimized */}
      <header className="relative min-h-[90vh] sm:min-h-[700px] flex items-center justify-center overflow-hidden bg-slate-950 pt-20 pb-10">
        <div className="absolute inset-0 z-0 bg-gradient-to-br from-slate-900 via-blue-950 to-slate-950" />
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-1/4 left-1/4 w-64 sm:w-96 h-64 sm:h-96 bg-blue-500 rounded-full blur-[100px] sm:blur-[128px]" />
          <div className="absolute bottom-1/4 right-1/4 w-64 sm:w-96 h-64 sm:h-96 bg-green-500 rounded-full blur-[100px] sm:blur-[128px]" />
        </div>

        <div className="relative z-10 max-w-4xl mx-auto text-center px-4 sm:px-6">
          <div className="inline-flex items-center gap-2 bg-yellow-500/10 text-yellow-500 border border-yellow-500/20 px-4 py-2 rounded-full text-[10px] font-black uppercase tracking-wider mb-6 sm:mb-8 animate-in slide-in-from-top duration-500">
            <Star size={12} fill="currentColor" />
            <span className="hidden sm:inline">Exclusivo • Transferências 2026</span>
            <span className="sm:hidden">Transferências 2026</span>
          </div>
          
          <h1 className="text-4xl sm:text-6xl lg:text-8xl font-black text-white mb-4 sm:mb-6 tracking-tighter leading-[0.9]">
            DINHEIRO <br className="sm:hidden" /> <span className="text-green-500 italic">NA CONTA.</span>
          </h1>
          
          <p className="text-slate-300 text-base sm:text-xl lg:text-2xl mb-8 sm:mb-12 max-w-lg mx-auto font-medium leading-relaxed px-2">
            Receba transferências imediatas via PIX. A plataforma mais fiável do mercado.
          </p>
          
          <div className="flex flex-col sm:flex-row justify-center gap-3 sm:gap-4 px-4">
            <button 
              onClick={() => { setShowAiChat(true); setAiResponse(''); }}
              className="flex items-center justify-center gap-3 bg-indigo-600/20 backdrop-blur-xl px-5 sm:px-6 py-4 rounded-2xl border border-indigo-500/30 hover:bg-indigo-600/40 transition-all touch-manipulation"
            >
              <Sparkles className="text-indigo-400" size={20} />
              <span className="text-white font-black text-xs uppercase tracking-wider">Consultor IA ✨</span>
            </button>
          </div>
        </div>
      </header>

      {/* Promo Section - Mobile Optimized */}
      <section className="px-3 sm:px-4 -mt-16 sm:-mt-20 relative z-20" id="planos">
        <div className="max-w-4xl mx-auto">
          <div 
            onClick={() => handleSelectPlan(plans[0])}
            className="group relative bg-slate-900 rounded-2xl sm:rounded-[3rem] p-6 sm:p-10 shadow-2xl overflow-hidden cursor-pointer border-2 border-yellow-500/40 hover:border-yellow-500 transition-all duration-500 active:scale-[0.98] shine-effect touch-manipulation"
          >
            <div className="relative z-10 flex flex-col sm:flex-row items-center justify-between gap-4 sm:gap-6">
              <div className="text-center sm:text-left">
                <div className="bg-yellow-500 text-black px-3 py-1 rounded-full text-[9px] font-black uppercase tracking-tighter w-fit mb-3 sm:mb-4 mx-auto sm:mx-0">
                  ⚡ OPORTUNIDADE
                </div>
                <h2 className="text-2xl sm:text-4xl font-black text-white mb-1">PACOTE TESTE</h2>
                <p className="text-yellow-500 font-bold text-base sm:text-xl uppercase tracking-widest">Invista 80 → Receba 800</p>
              </div>
              <div className="flex items-center gap-3 text-white font-black bg-white/10 group-hover:bg-yellow-500 group-hover:text-black w-full sm:w-auto px-6 sm:px-10 py-4 sm:py-5 rounded-2xl transition-all shadow-xl border border-white/10 text-sm sm:text-base justify-center">
                GANHE R$ 800 ✨ <ArrowRight size={20} className="group-hover:translate-x-2 transition-transform hidden sm:block" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Grid de Ganhos - Mobile Optimized */}
      <section className="px-3 sm:px-4 py-12 sm:py-24 max-w-6xl mx-auto w-full">
        <div className="mb-8 sm:mb-14 text-center">
          <h3 className="text-2xl sm:text-4xl font-black text-slate-900 tracking-tighter mb-2 flex items-center justify-center gap-3">
            <Sparkles className="text-blue-600" />
            Tabela de Ganhos ✨
          </h3>
          <p className="text-slate-500 font-medium text-sm sm:text-base">Transferências seguras 24 horas.</p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-6">
          {plans.slice(1).map((plan, index) => (
            <div 
              key={index}
              onClick={() => handleSelectPlan(plan)}
              className="group bg-white border-2 border-slate-100 p-4 sm:p-8 rounded-2xl sm:rounded-[2rem] shadow-sm hover:shadow-xl hover:border-blue-600/50 hover:-translate-y-1 sm:hover:-translate-y-3 transition-all duration-300 cursor-pointer flex flex-col justify-between active:scale-[0.98] relative overflow-hidden shine-effect touch-manipulation"
            >
              <div className="absolute top-0 right-0 p-4 opacity-[0.03] group-hover:opacity-[0.1] transition-all transform group-hover:scale-110">
                <DollarSign size={60} />
              </div>
              <div>
                <div className="flex justify-between items-start mb-3 sm:mb-6">
                  <div className="text-[9px] sm:text-[10px] font-black text-slate-400 uppercase tracking-wider group-hover:text-blue-600 transition-colors">PREMIUM</div>
                  {plan.affiliate && <div className="bg-blue-50 text-blue-600 p-1.5 sm:p-2 rounded-lg group-hover:bg-blue-600 group-hover:text-white transition-all"><Users size={12} className="sm:hidden" /><Users size={16} className="hidden sm:block" /></div>}
                </div>
                <div className="text-slate-500 text-[10px] sm:text-sm font-bold uppercase mb-1">Invest R$ {plan.invest}</div>
                <div className="text-xl sm:text-4xl font-black text-slate-900 group-hover:text-blue-700 transition-colors">
                  Receba <span className="text-green-600 italic">R$ {plan.return}</span>
                </div>
              </div>
              <div className="mt-4 sm:mt-10 pt-3 sm:pt-6 border-t border-slate-50 flex items-center justify-between">
                <span className="text-[9px] sm:text-[10px] font-black text-green-600 uppercase flex items-center gap-1 sm:gap-2">
                  <CheckCircle size={12} className="animate-pulse" /> PIX
                </span>
                <div className="bg-slate-900 text-white p-2 sm:p-3 rounded-xl group-hover:bg-blue-600 transition-all shadow-lg">
                  <ChevronRight size={16} className="sm:hidden" />
                  <ChevronRight size={20} className="hidden sm:block" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Footer - Mobile Optimized */}
      <footer className="bg-slate-950 text-slate-500 py-12 sm:py-20 px-4 sm:px-6 border-t border-white/5 mt-auto">
        <div className="max-w-6xl mx-auto flex flex-col gap-10 sm:gap-16 text-center">
          <div className="flex flex-col sm:flex-row justify-between items-center gap-6 sm:gap-10">
            <div className="flex items-center gap-3">
              <div className="bg-green-500 p-2 rounded-xl shadow-lg shadow-green-500/20">
                <DollarSign className="text-white" size={24} />
              </div>
              <div className="text-left">
                <span className="font-black text-white text-xl sm:text-2xl block tracking-tighter leading-none">DINHEIROAGORA</span>
                <span className="text-[9px] uppercase font-bold text-slate-600 tracking-widest">Finanças Digitais 2026</span>
              </div>
            </div>
            
            <button 
              onClick={() => setShowAffiliateModal(true)}
              className="bg-white/5 hover:bg-white/10 text-white px-6 sm:px-8 py-3 sm:py-4 rounded-2xl border border-white/10 transition-all font-black text-xs sm:text-sm hover:scale-105 active:scale-95 touch-manipulation"
            >
              SEJA AFILIADO ✨
            </button>
          </div>
          
          <div className="flex flex-col sm:flex-row justify-between items-center pt-8 border-t border-white/5 gap-4 text-[10px] font-bold">
            <p>© 2026 DINHEIROAGORA.XDEALS.ONLINE</p>
            <div className="flex items-center gap-2 text-slate-400">
              <Phone size={12} />
              <span>Suporte via WhatsApp</span>
            </div>
          </div>
        </div>
      </footer>
    </main>
  )

  // Checkout View - Mobile Optimized
  const renderCheckout = () => (
    <div className="min-h-screen bg-slate-50 flex flex-col animate-in slide-in-from-right duration-400">
      <div className="w-full max-w-lg mx-auto p-3 sm:p-4 flex-1">
        <button 
          onClick={() => setView('home')}
          className="mb-6 sm:mb-8 flex items-center gap-3 text-slate-400 font-black text-[10px] uppercase tracking-widest hover:text-blue-600 transition-colors touch-manipulation py-2"
        >
          <div className="bg-white p-2 sm:p-3 rounded-xl shadow-sm group-hover:bg-blue-600 transition-all">←</div>
          <span className="hidden sm:inline">Voltar para Tabela</span>
          <span className="sm:hidden">Voltar</span>
        </button>

        <div className="bg-white rounded-2xl sm:rounded-[3rem] shadow-xl overflow-hidden border border-slate-100 mb-16">
          <div className="bg-gradient-to-br from-indigo-700 to-blue-900 p-6 sm:p-10 text-white text-center">
            <div className="bg-white/10 w-16 h-16 sm:w-20 sm:h-20 rounded-2xl flex items-center justify-center mx-auto mb-4 sm:mb-6 backdrop-blur-lg border border-white/20">
              <CreditCard size={28} className="sm:hidden" />
              <CreditCard size={32} className="hidden sm:block" />
            </div>
            <p className="text-blue-200 text-[9px] sm:text-[10px] font-black uppercase tracking-widest mb-2 sm:mb-3 opacity-80">Retorno garantido</p>
            <div className="text-4xl sm:text-5xl font-black mb-1">R$ {selectedPlan?.return}</div>
            <p className="text-blue-100/60 text-xs font-medium">Valor líquido via PIX</p>
          </div>

          <form onSubmit={handleCheckoutSubmit} className="p-5 sm:p-8 space-y-5 sm:space-y-8">
            <div className="space-y-4 sm:space-y-6">
              <div className="space-y-2">
                <Label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Nome Completo</Label>
                <Input 
                  required
                  className="w-full bg-slate-50 border-2 border-slate-100 rounded-xl sm:rounded-2xl p-4 sm:p-5 text-slate-900 focus:border-blue-600 outline-none transition-all font-bold placeholder:text-slate-300 text-base h-12 sm:h-14 touch-manipulation"
                  placeholder="Seu nome"
                  value={formData.nome}
                  onChange={(e) => setFormData({...formData, nome: e.target.value})}
                />
              </div>
              <div className="space-y-2">
                <Label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Chave PIX</Label>
                <Input 
                  required
                  className="w-full bg-slate-50 border-2 border-slate-100 rounded-xl sm:rounded-2xl p-4 sm:p-5 text-slate-900 focus:border-blue-600 outline-none transition-all font-bold placeholder:text-slate-300 text-base h-12 sm:h-14 touch-manipulation"
                  placeholder="CPF, Email ou Telefone"
                  value={formData.chavePix}
                  onChange={(e) => setFormData({...formData, chavePix: e.target.value})}
                />
              </div>

              <div className="space-y-2">
                <Label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">ID Recomendação (Opcional)</Label>
                <Input 
                  className="w-full bg-slate-50 border-2 border-slate-100 rounded-xl sm:rounded-2xl p-4 sm:p-5 text-blue-600 focus:border-blue-600 outline-none transition-all font-bold placeholder:text-slate-300 text-base h-12 sm:h-14 touch-manipulation"
                  placeholder="ID do consultor"
                  value={formData.recomendadoPor}
                  onChange={(e) => setFormData({...formData, recomendadoPor: e.target.value})}
                />
              </div>
            </div>

            <div className="bg-blue-50/50 p-4 sm:p-6 rounded-2xl border border-blue-100 flex gap-3 sm:gap-5">
              <div className="bg-blue-600 text-white p-2 sm:p-3 rounded-xl flex-shrink-0 h-fit shadow-lg">
                <Lock size={18} className="sm:hidden" />
                <Lock size={20} className="hidden sm:block" />
              </div>
              <p className="text-[9px] sm:text-[10px] text-blue-800 leading-relaxed font-black uppercase tracking-tight">
                Transferência Segura • Pagamento de R$ {selectedPlan?.invest} com garantia.
              </p>
            </div>

            <Button 
              type="submit"
              className="w-full bg-green-600 hover:bg-green-700 text-white font-black py-4 sm:py-6 rounded-2xl sm:rounded-[2rem] shadow-xl transition-all flex items-center justify-center gap-3 text-base sm:text-xl active:scale-95 h-12 sm:h-16 touch-manipulation"
            >
              CONFIRMAR PIX
              <ChevronRight size={20} className="sm:hidden" />
              <ChevronRight size={24} className="hidden sm:block" />
            </Button>
          </form>
        </div>
      </div>
    </div>
  )

  // Success View - Mobile Optimized
  const renderSuccess = () => (
    <div className="min-h-screen bg-white flex items-center justify-center p-4 sm:p-6 animate-in zoom-in-95 duration-500">
      <div className="max-w-md w-full text-center">
        <div className="relative inline-block mb-8 sm:mb-12">
          <div className="w-20 h-20 sm:w-28 sm:h-28 bg-green-100 rounded-2xl sm:rounded-[3rem] flex items-center justify-center text-green-600 animate-bounce">
            <CheckCircle size={40} className="sm:hidden" />
            <CheckCircle size={56} className="hidden sm:block" />
          </div>
          <div className="absolute -bottom-2 -right-2 sm:-bottom-3 sm:-right-3 bg-blue-600 text-white p-2.5 sm:p-3.5 rounded-xl sm:rounded-2xl shadow-2xl">
            <Zap size={16} className="sm:hidden" />
            <Zap size={20} className="hidden sm:block" />
          </div>
        </div>
        
        <h2 className="text-3xl sm:text-5xl font-black text-slate-900 mb-3 sm:mb-4 tracking-tighter uppercase leading-none">Validando ✨</h2>
        <p className="text-slate-500 mb-8 sm:mb-12 px-2 text-base sm:text-lg font-bold italic">
          Sistema verificando sua transferência.
        </p>
        
        <div className="bg-slate-50 border-2 border-slate-100 p-6 sm:p-10 rounded-2xl sm:rounded-[3rem] mb-8 sm:mb-12 text-left space-y-5 sm:space-y-8">
          <h3 className="font-black text-slate-900 flex items-center gap-3 uppercase text-xs tracking-widest">
            <Target size={18} className="text-blue-600 sm:hidden" />
            <Target size={20} className="text-blue-600 hidden sm:block" />
            Orientações:
          </h3>
          <ul className="space-y-4 sm:space-y-6">
            {[
              'Feche a aba do checkout.',
              'Retorno em 10-15 minutos.',
              'Aguarde a notificação bancária.'
            ].map((text, i) => (
              <li key={i} className="flex gap-3 sm:gap-5 text-slate-600 font-bold text-xs sm:text-sm leading-snug">
                <span className="bg-white border-2 border-slate-200 text-blue-600 w-8 h-8 sm:w-10 sm:h-10 rounded-xl sm:rounded-2xl flex items-center justify-center flex-shrink-0 text-[10px] sm:text-xs font-black shadow-sm">{i+1}</span>
                <span className="pt-1.5 sm:pt-2">{text}</span>
              </li>
            ))}
          </ul>
        </div>

        <button 
          onClick={() => setView('home')}
          className="w-full bg-slate-900 text-white font-black py-4 sm:py-6 rounded-2xl sm:rounded-[2rem] hover:bg-slate-800 transition-all text-base sm:text-xl shadow-xl active:scale-95 uppercase tracking-wider flex items-center justify-center gap-2 touch-manipulation"
        >
          <CheckCheck size={20} className="sm:hidden" />
          <CheckCheck size={24} className="hidden sm:block" />
          <span className="sm:hidden">CONCLUÍDO</span>
          <span className="hidden sm:inline">CONCLUÍDO • FECHAR</span>
        </button>
      </div>
    </div>
  )

  return (
    <div className="min-h-screen bg-white font-sans text-slate-900 selection:bg-blue-600 selection:text-white">
      {showAffiliateModal && <AffiliateModal />}
      <AIChatDrawer />
      {view === 'home' && renderHome()}
      {view === 'checkout' && renderCheckout()}
      {view === 'success' && renderSuccess()}
    </div>
  )
}
