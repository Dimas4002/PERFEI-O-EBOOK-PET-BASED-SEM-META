/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Check, ShieldCheck, Lock, Heart, AlertCircle, TrendingDown } from 'lucide-react';
import { motion } from 'motion/react';

export default function App() {
  return (
    <main className="min-h-screen bg-white font-sans text-gray-900 overflow-x-hidden select-none">
      {/* 1. Faixa de Alerta - RED FOR URGENCY */}
      <div className="bg-[#e31c1c] text-white text-center py-4 px-4 font-bold text-sm leading-tight">
        Atenção! <span className="text-[#f1c40f]">Aproveite hoje</span> por <span className="text-white font-black underline">R$ 37,90</span> para garantir o <span className="text-[#f1c40f]">DESCONTO</span>.
      </div>

      {/* 2. Headline Section - DARK NAVY BACKGROUND */}
      <section className="bg-[#0a192f] text-center py-12 px-6">
        <h1 className="text-3xl sm:text-4xl font-black mb-8 leading-tight text-white">
          Assuma o Controle Total da <span className="text-[#2ecc71]">Saúde do Seu Pet</span> e <span className="text-[#f1c40f]">Economize Milhares</span> de Reais!
        </h1>

        <p className="text-lg sm:text-xl font-bold mb-10 text-slate-200 max-w-3xl mx-auto leading-relaxed">
          <span className="text-[#00d2ff]">Domine emergências</span>, blinde a saúde com <span className="text-[#00d2ff]">alimentação natural estratégica</span> e <span className="text-[#00d2ff]">economize milhares</span> com a segurança de um especialista 24h.
        </p>

        {/* Mockup Image */}
        <div className="mb-10 flex justify-center">
          <div className="relative w-full max-w-2xl">
            <img 
              src="/hero-mockup.webp" 
              alt="Manual do Tutor de Elite Mockup" 
              width="672"
              height="500"
              className="w-full h-auto drop-shadow-[0_20px_50px_rgba(212,175,55,0.2)]"
            />
          </div>
        </div>

        {/* 2.1 Conexão Imediata - Quick Bullets */}
        <div className="max-w-5xl mx-auto mb-12 grid grid-cols-1 md:grid-cols-3 gap-4 text-left">
          <div className="bg-white/5 border border-white/10 p-4 rounded-xl backdrop-blur-sm">
            <div className="flex gap-3">
              <span className="text-2xl shrink-0">🛡️</span>
              <p className="text-sm sm:text-base text-slate-200 leading-snug">
                <span className="text-[#f1c40f] font-black uppercase block mb-1 text-xs">Emergências:</span>
                Salve seu pet em engasgos e crises.
              </p>
            </div>
          </div>

          <div className="bg-white/5 border border-white/10 p-4 rounded-xl backdrop-blur-sm">
            <div className="flex gap-3">
              <span className="text-2xl shrink-0">🍎</span>
              <p className="text-sm sm:text-base text-slate-200 leading-snug">
                <span className="text-[#2ecc71] font-black uppercase block mb-1 text-xs">Saúde Natural:</span>
                Receitas para blindar a imunidade.
              </p>
            </div>
          </div>

          <div className="bg-white/5 border border-white/10 p-4 rounded-xl backdrop-blur-sm">
            <div className="flex gap-3">
              <span className="text-2xl shrink-0">💰</span>
              <p className="text-sm sm:text-base text-slate-200 leading-snug">
                <span className="text-[#2ecc71] font-black uppercase block mb-1 text-xs">Economia Real:</span>
                Poupe até <span className="text-white">R$ 2.450</span> no veterinário.
              </p>
            </div>
          </div>
        </div>

        {/* 3. Bloco de Oferta */}
        <div className="space-y-1 mb-8">
          <p className="text-lg font-bold text-slate-300">E-book completo na promoção de <span className="line-through decoration-slate-300 relative inline-block"><span className="text-slate-300">R$ 97,90</span><span className="absolute inset-0 flex items-center justify-center"><span className="w-full h-[1px] bg-slate-300 rotate-[-15deg]"></span></span></span></p>
          <div className="flex flex-col items-center">
            <span className="text-4xl font-black text-[#2ecc71] tracking-tighter uppercase">POR:</span>
            <span className="text-7xl font-black text-[#e31c1c]">R$ 37,90</span>
          </div>
        </div>

        <a href="https://pay.cakto.com.br/cjpzxzv_843146" target="_blank" rel="noopener noreferrer" className="block w-full max-w-xs mx-auto">
          <motion.button 
            animate={{ scale: [1, 1.05, 1] }}
            transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
            className="w-full bg-[#25d366] hover:bg-[#128c7e] text-white font-black py-5 rounded-md shadow-[0_10px_30px_rgba(37,211,102,0.4)] flex items-center justify-center gap-2 transition-all text-lg uppercase"
          >
            <Check className="w-6 h-6 stroke-[4px]" />
            EU QUERO SER UM TUTOR DE ELITE
          </motion.button>
        </a>

        <div className="mt-6 space-y-2 text-sm font-bold text-slate-300">
          <p>Pagamento Único</p>
          <p className="flex items-center justify-center gap-1 text-slate-300">
            Acesso imediato e vitalício.
          </p>
          <p className="flex items-center justify-center gap-1 text-xs opacity-90 text-slate-200">
            <Lock className="w-3 h-3" /> Compra 100% Segura e Satisfação Garantida!
          </p>
        </div>
      </section>

      {/* Section 2: Connection Section - VERY LIGHT GRAY BACKGROUND */}
      <section className="py-16 px-8 bg-gray-50">
        <div className="max-w-2xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-10 leading-tight text-[#0a192f]">"Por que você vai amar este Manual"</h2>
          <div className="space-y-6 text-gray-800 leading-relaxed text-lg text-center">
            <p>
              Você quer dar o melhor para o seu pet sem precisar gastar uma fortuna em clínicas e farmácias? O problema é que a maioria dos tutores só age quando o animal já está sofrendo e a conta do veterinário já está nas alturas.
            </p>
            <p className="font-bold text-[#0a192f]">
              Nosso guia transforma você em um Guardião: você aprenderá desde a culinária funcional que prolonga a vida até os protocolos de emergência para engasgos e envenenamentos. É o único material que une Saúde Preventiva, Psicologia Canina e Economia Real em um só lugar.
            </p>
          </div>
        </div>
      </section>

      {/* Section 3: The 3 Pillars - WHITE BACKGROUND */}
      <section className="py-16 px-8 bg-white">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-16 leading-tight text-[#0a192f]">Por que este é o Plano Definitivo?</h2>
          
          <div className="space-y-20">
            {/* Pillar 1 */}
            <div className="flex flex-col items-center">
              <div className="bg-[#2ecc71]/10 p-6 rounded-full mb-6">
                <Heart className="w-12 h-12 text-[#2ecc71]" />
              </div>
              <h3 className="text-2xl font-bold text-[#0a192f] mb-4 uppercase">Saúde e Longevidade</h3>
              <p className="text-gray-600 text-lg">Diagnósticos visuais de 60 segundos e nutrição estratégica para evitar doenças antes que elas apareçam.</p>
            </div>

            {/* Pillar 2 */}
            <div className="flex flex-col items-center">
              <div className="bg-[#1e3a8a]/10 p-6 rounded-full mb-6">
                <TrendingDown className="w-12 h-12 text-[#1e3a8a]" />
              </div>
              <h3 className="text-2xl font-bold text-[#0a192f] mb-4 uppercase">Economia Real no Bolso</h3>
              <p className="text-gray-600 text-lg">Aprenda a cuidar da higiene clínica e a fazer produtos seguros em casa, reduzindo custos desnecessários.</p>
            </div>

            {/* Pillar 3 */}
            <div className="flex flex-col items-center">
              <div className="bg-[#2ecc71]/10 p-6 rounded-full mb-6">
                <ShieldCheck className="w-12 h-12 text-[#2ecc71]" />
              </div>
              <h3 className="text-2xl font-bold text-[#0a192f] mb-4 uppercase">Segurança em Emergências</h3>
              <p className="text-gray-600 text-lg">Tenha o sangue frio e a técnica certa (Heimlich e Primeiros Socorros) para agir quando cada segundo conta.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Authority Section */}
      <div className="py-16 px-8 text-center max-w-2xl mx-auto">
        <h2 className="text-3xl font-bold text-[#2ecc71] mb-8 uppercase">Aprovado:</h2>
        <p className="text-xl font-bold leading-tight text-[#0a192f]">
          Conteúdo Original Edição 2026 baseado em Diretrizes de Bem-Estar Veterinário e Protocolos de Elite.
        </p>
        
        {/* Bonus Image moved here as requested */}
        <div className="mt-10 flex justify-center">
          <img 
            src="/bonus-image.webp" 
            alt="Bônus Exclusivos" 
            width="1024"
            height="500"
            className="w-full max-w-5xl h-auto drop-shadow-2xl"
          />
        </div>
      </div>

      {/* Section 4: Checklist & Offer Section - DARK NAVY BACKGROUND */}
      <section className="py-20 px-8 bg-[#0a192f] text-white text-center">
        <div className="max-w-md mx-auto">
          <h2 className="text-3xl font-bold mb-8">Tudo sobre o eBook!</h2>
          
          {/* eBook Image moved to be directly below the title */}
          <div className="mb-10 flex justify-center">
            <img 
              src="/hero-mockup.webp" 
              alt="eBook Mockup" 
              width="576"
              height="430"
              className="w-full max-w-xl h-auto drop-shadow-[0_20px_50px_rgba(212,175,55,0.2)]"
            />
          </div>

          <p className="text-xl mb-10 font-medium">Comprar o E-book é fácil, prático e 100% seguro.</p>
          
          <div className="space-y-4 text-left mb-16 px-4">
            {[
              { text: 'Manual de Saúde e Sobrevivência', bonus: false },
              { text: 'Diagnóstico Visual de 60 Segundos', bonus: false },
              { text: 'Protocolos de Primeiros Socorros', bonus: false },
              { text: 'Estratégias de Economia Real', bonus: false },
              { text: '7 Dias de Garantia', bonus: false },
              { text: 'Bônus 1: Guia do Cão Calmo e Equilibrado', bonus: true },
              { text: 'Bônus 2: Culinária e Estética Natural', bonus: true },
              { text: 'Acesso Vitalício e Imediato', bonus: false }
            ].map((item, i) => (
              <div key={i} className="flex items-center gap-3">
                <div className="bg-[#2ecc71] rounded-full p-0.5 shrink-0">
                  <Check className="w-4 h-4 text-white stroke-[4px]" />
                </div>
                <span className={`font-bold text-lg ${item.bonus ? 'text-[#f1c40f]' : 'text-white'}`}>
                  {item.text}
                </span>
              </div>
            ))}
          </div>

          {/* Pricing Block inside the same section */}
          <div className="mb-16">
            <p className="text-xl font-bold mb-2 text-slate-300">
              E-book completo na promoção de <span className="line-through decoration-[#e31c1c] decoration-2">R$ 97,90</span>
            </p>
            <div className="flex flex-col items-center mb-4">
              <span className="text-6xl font-black text-[#2ecc71] tracking-tighter uppercase">POR: R$ 37,90</span>
            </div>
            <p className="text-xl font-bold mb-8 text-white">ou até 4x de R$ 10,03 no cartão</p>
            
            <a href="https://pay.cakto.com.br/cjpzxzv_843146" target="_blank" rel="noopener noreferrer" className="block w-full max-w-xs mx-auto">
              <motion.button 
                animate={{ scale: [1, 1.05, 1] }}
                transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
                className="w-full bg-[#25d366] hover:bg-[#128c7e] text-white font-black py-5 rounded-md shadow-[0_10px_30px_rgba(37,211,102,0.4)] flex items-center justify-center gap-2 transition-all text-xl uppercase"
              >
                <Check className="w-6 h-6 stroke-[4px]" />
                Compre Agora
              </motion.button>
            </a>
          </div>
        </div>
      </section>

      {/* Guarantee Section - LIGHT GRAY BACKGROUND */}
      <section className="py-20 px-8 text-center bg-gray-50">
        <h2 className="text-3xl font-bold mb-10 leading-tight text-[#0a192f]">Satisfação garantida ou seu dinheiro de volta</h2>
        <div className="flex justify-center mb-10">
          <div className="w-96 h-96 relative flex items-center justify-center">
            <img 
              src="/guarantee-seal.webp" 
              alt="Garantia 7 Dias" 
              width="384"
              height="384"
              className="w-full h-full object-contain"
            />
          </div>
        </div>
        <p className="text-gray-800 max-w-md mx-auto leading-relaxed font-bold text-lg text-center">
          Confiamos tanto na eficácia do manual que caso você utilize ele durante <span className="text-[#e31c1c]">7 dias</span> e não aprenda algo que proteja seu pet, <span className="text-[#e31c1c]">devolvemos o seu dinheiro</span>. Isso mesmo!
        </p>
      </section>

      {/* Footer */}
      <footer className="py-16 px-8 text-center bg-white border-t border-gray-100">
        <p className="text-sm font-bold text-[#0a192f] mb-12 uppercase tracking-widest">COMPRA 100% SEGURA</p>
        
        <div className="space-y-4 mb-16 text-left max-w-xs mx-auto">
          <div className="flex flex-col gap-4">
            <a href="#" className="block text-base font-bold text-gray-900 hover:text-[#1e3a8a] transition-colors">➤ Aviso Legal</a>
            <a href="#" className="block text-base font-bold text-gray-900 hover:text-[#1e3a8a] transition-colors">➤ Políticas de Privacidade</a>
            <a href="#" className="block text-base font-bold text-gray-900 hover:text-[#1e3a8a] transition-colors">➤ Termos e Condições</a>
          </div>
        </div>

        <div className="mb-16">
          <p className="text-sm font-bold text-gray-900 mb-6">Formas de pagamento:</p>
          <div className="flex justify-center items-center gap-2 max-w-xs mx-auto">
            {/* Payment image removed as requested */}
          </div>
        </div>

        <p className="text-[10px] text-gray-400 font-bold">
          © 2026 Manual do Tutor de Elite - Todos os direitos reservados.
        </p>
      </footer>
    </main>
  );
}
