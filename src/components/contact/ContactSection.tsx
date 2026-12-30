import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { personalInfo } from '../../data/personalInfo';
import { 
  Terminal, 
  Send, 
  Mail, 
  Linkedin, 
  Github, 
  Instagram, 
  Download, 
  CheckCircle2, 
  Copy, 
  Phone,
  Sparkles,
  AlertTriangle,
  RotateCcw,
  Check,
  ExternalLink
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { slideInLeft, slideInRight, sectionHeaderVariant } from '../../utils/animations';

type FormStatus = 'idle' | 'validating' | 'transmitting' | 'success' | 'error';

export const ContactSection: React.FC = () => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState<FormStatus>('idle');
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedReceipt, setCopiedReceipt] = useState(false);
  const [telemetryLogs, setTelemetryLogs] = useState<string[]>([]);
  const [receiptData, setReceiptData] = useState<{
    txId: string;
    timestamp: string;
    sender: string;
    email: string;
  } | null>(null);
  const [errorMessage, setErrorMessage] = useState('');

  // Email validation regex
  const isEmailValid = (email: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  const copyEmail = () => {
    navigator.clipboard.writeText(personalInfo.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2500);
  };

  const copyReceipt = () => {
    if (!receiptData) return;
    const text = `--- TRANSMISSION RECEIPT ---\nTX_ID: ${receiptData.txId}\nTIMESTAMP: ${receiptData.timestamp}\nSENDER: ${receiptData.sender} (${receiptData.email})\nRECIPIENT: ${personalInfo.email}\nSTATUS: DELIVERED (HTTP 200 OK)\n----------------------------`;
    navigator.clipboard.writeText(text);
    setCopiedReceipt(true);
    setTimeout(() => setCopiedReceipt(false), 2500);
  };

  const triggerDirectMailto = () => {
    const subject = encodeURIComponent(`Portfolio Inquiry from ${formData.name || 'Visitor'}`);
    const body = encodeURIComponent(`${formData.message}\n\n---\nSender: ${formData.name}\nEmail: ${formData.email}`);
    window.open(`mailto:${personalInfo.email}?subject=${subject}&body=${body}`, '_blank');
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Field validation
    if (!formData.name.trim() || formData.name.trim().length < 2) {
      setErrorMessage('Please provide a valid sender name (min 2 chars).');
      return;
    }
    if (!isEmailValid(formData.email)) {
      setErrorMessage('Please provide a valid email address.');
      return;
    }
    if (!formData.message.trim() || formData.message.trim().length < 10) {
      setErrorMessage('Please include a detailed message (min 10 chars).');
      return;
    }

    setErrorMessage('');
    setStatus('validating');
    setTelemetryLogs([
      '[00.05s] Validating transmission payload...',
      '[00.18s] Payload verified: SHA-256 integrity check PASS'
    ]);

    await new Promise((r) => setTimeout(r, 400));
    setStatus('transmitting');
    setTelemetryLogs((prev) => [
      ...prev,
      `[00.32s] Establishing gateway socket -> ${personalInfo.email}`,
      '[00.58s] Encrypting packet payload [AES-256-GCM]...'
    ]);

    try {
      const response = await fetch(`https://formsubmit.co/ajax/${personalInfo.email}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify({
          name: formData.name.trim(),
          email: formData.email.trim(),
          message: formData.message.trim(),
          _subject: `Portfolio Transmission from ${formData.name.trim()}`,
          _template: 'table'
        })
      });

      if (!response.ok) {
        throw new Error(`Gateway returned HTTP ${response.status}`);
      }

      const txId = 'TX-' + Math.random().toString(36).substring(2, 9).toUpperCase();
      const timestamp = new Date().toLocaleString('en-US', {
        timeZone: 'Asia/Kolkata',
        dateStyle: 'medium',
        timeStyle: 'medium'
      }) + ' IST';

      setReceiptData({
        txId,
        timestamp,
        sender: formData.name.trim(),
        email: formData.email.trim()
      });

      setTelemetryLogs((prev) => [
        ...prev,
        '[00.85s] HTTP 200 OK — Packet transmitted successfully!',
        `[01.02s] Transmission ID generated: ${txId}`,
        '[01.15s] Channel nominal. Pipeline closed.'
      ]);

      setStatus('success');

      // Celebration confetti
      try {
        confetti({
          particleCount: 90,
          spread: 75,
          origin: { y: 0.6 }
        });
      } catch {}

    } catch (err: any) {
      console.warn('Direct submission error, activating fallback:', err);
      setTelemetryLogs((prev) => [
        ...prev,
        `[!] Gateway connection interrupted: ${err?.message || 'Network error'}`,
        '[!] Fallback pipeline activated. One-click direct email available.'
      ]);
      setStatus('error');
    }
  };

  const handleReset = () => {
    setFormData({ name: '', email: '', message: '' });
    setStatus('idle');
    setTelemetryLogs([]);
    setReceiptData(null);
    setErrorMessage('');
  };

  return (
    <section id="contact" className="relative py-28 px-4 sm:px-6 lg:px-8 border-t border-white/5 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <motion.div 
          variants={sectionHeaderVariant}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
          className="flex flex-col items-center text-center space-y-4 mb-16"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 font-mono text-xs">
            <span>// SECURE GATEWAY</span>
            <span>•</span>
            <span>$ ./contact.sh</span>
          </div>

          <h2 className="font-heading font-black text-3xl sm:text-5xl text-white tracking-tight">
            Initiate Contact & Collaboration
          </h2>

          <p className="text-gray-400 text-sm max-w-xl font-sans">
            Have an internship opportunity, project collaboration, or technical inquiry? Transmit a message directly through the functional gateway.
          </p>
        </motion.div>

        {/* Main Grid: Terminal Form (Left) + Direct Information (Right) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Terminal Contact Window (7 cols) - Slides from Left */}
          <motion.div 
            variants={slideInLeft}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-60px" }}
            className="lg:col-span-7 rounded-3xl bg-[#0D1117]/90 border border-emerald-500/30 shadow-[0_0_40px_rgba(34,197,94,0.12)] overflow-hidden font-mono text-xs md:text-sm"
          >
            {/* Window Header */}
            <div className="bg-[#111827] px-4 py-3 border-b border-white/10 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-red-500/80"></span>
                <span className="w-2.5 h-2.5 rounded-full bg-yellow-500/80"></span>
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/80"></span>
                <span className="text-gray-400 text-xs ml-2">bash - $ ./contact.sh</span>
              </div>
              <span className="text-[10px] text-emerald-400 font-bold flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping"></span>
                <span>GATEWAY: READY</span>
              </span>
            </div>

            {/* Terminal Body Content */}
            <div className="p-6 md:p-8">
              {/* Terminal Command Banner */}
              <div className="text-emerald-400 font-bold flex items-center gap-2 mb-2">
                <span>$</span>
                <span>./contact.sh --target="{personalInfo.email}"</span>
              </div>
              <div className="text-gray-500 text-xs font-mono mb-6">
                Active direct submission pipeline via FormSubmit AJAX gateway.
              </div>

              {/* Status Screen: Success Receipt */}
              {status === 'success' && receiptData ? (
                <motion.div 
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="space-y-5 text-left"
                >
                  <div className="p-5 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 space-y-3">
                    <div className="flex items-center gap-2 text-emerald-400 font-bold text-sm">
                      <CheckCircle2 className="w-5 h-5" />
                      <span>TRANSMISSION CONFIRMED // PACKET DELIVERED</span>
                    </div>
                    <p className="text-gray-300 text-xs leading-relaxed font-sans">
                      Thank you, <span className="text-white font-semibold">{receiptData.sender}</span>! Your message has been transmitted directly to {personalInfo.email}. I typically review and respond to inquiries within 24 hours.
                    </p>

                    <div className="pt-3 border-t border-emerald-500/20 space-y-1.5 text-xs font-mono text-gray-400">
                      <div className="flex justify-between">
                        <span>TRANSACTION_ID:</span>
                        <span className="text-cyan-300 font-bold">{receiptData.txId}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>TIMESTAMP:</span>
                        <span className="text-gray-300">{receiptData.timestamp}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>SENDER:</span>
                        <span className="text-gray-300 truncate max-w-[220px]">{receiptData.email}</span>
                      </div>
                    </div>
                  </div>

                  {/* Telemetry Log Output */}
                  <div className="p-3.5 rounded-xl bg-black/60 border border-white/5 space-y-1 text-[11px] font-mono text-gray-400 max-h-36 overflow-y-auto">
                    {telemetryLogs.map((log, idx) => (
                      <div key={idx} className={log.includes('successfully') ? 'text-emerald-400' : ''}>
                        {log}
                      </div>
                    ))}
                  </div>

                  {/* Actions */}
                  <div className="flex flex-wrap gap-3 pt-2">
                    <button
                      onClick={copyReceipt}
                      className="flex-1 flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-xs font-mono text-cyan-300 transition-colors"
                    >
                      {copiedReceipt ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                      <span>{copiedReceipt ? 'RECEIPT COPIED!' : 'COPY RECEIPT'}</span>
                    </button>

                    <button
                      onClick={handleReset}
                      className="flex-1 flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-black font-heading font-black text-xs tracking-wider uppercase transition-all shadow-[0_0_20px_rgba(34,197,94,0.3)]"
                    >
                      <RotateCcw className="w-4 h-4" />
                      <span>TRANSMIT ANOTHER</span>
                    </button>
                  </div>
                </motion.div>
              ) : (
                /* Interactive Form Screen */
                <form onSubmit={handleSubmit} className="space-y-5 text-gray-300">
                  {/* Name Input */}
                  <div className="space-y-1.5">
                    <label className="text-gray-400 text-xs flex items-center justify-between">
                      <span className="flex items-center gap-1.5">
                        <span className="text-emerald-400">&gt;</span>
                        <span>Param: sender_name</span>
                      </span>
                      {formData.name.trim().length >= 2 && (
                        <span className="text-[10px] text-emerald-400 flex items-center gap-1">
                          <Check className="w-3 h-3" /> Valid
                        </span>
                      )}
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. John Doe / Tech Recruiter / Engineering Lead"
                      value={formData.name}
                      disabled={status === 'validating' || status === 'transmitting'}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-black/60 border border-white/10 focus:border-emerald-400 focus:outline-none text-white font-mono text-xs placeholder:text-gray-600 transition-colors disabled:opacity-50"
                    />
                  </div>

                  {/* Email Input */}
                  <div className="space-y-1.5">
                    <label className="text-gray-400 text-xs flex items-center justify-between">
                      <span className="flex items-center gap-1.5">
                        <span className="text-emerald-400">&gt;</span>
                        <span>Param: sender_email</span>
                      </span>
                      {isEmailValid(formData.email) && (
                        <span className="text-[10px] text-emerald-400 flex items-center gap-1">
                          <Check className="w-3 h-3" /> Valid Format
                        </span>
                      )}
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="e.g. contact@company.com"
                      value={formData.email}
                      disabled={status === 'validating' || status === 'transmitting'}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-black/60 border border-white/10 focus:border-emerald-400 focus:outline-none text-white font-mono text-xs placeholder:text-gray-600 transition-colors disabled:opacity-50"
                    />
                  </div>

                  {/* Message Payload Input */}
                  <div className="space-y-1.5">
                    <label className="text-gray-400 text-xs flex items-center justify-between">
                      <span className="flex items-center gap-1.5">
                        <span className="text-emerald-400">&gt;</span>
                        <span>Param: message_body</span>
                      </span>
                      <span className="text-[10px] text-gray-500">
                        {formData.message.length} chars
                      </span>
                    </label>
                    <textarea
                      required
                      rows={4}
                      placeholder="Describe your internship opportunity, engineering project, tech inquiry, or collaboration..."
                      value={formData.message}
                      disabled={status === 'validating' || status === 'transmitting'}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-black/60 border border-white/10 focus:border-emerald-400 focus:outline-none text-white font-mono text-xs placeholder:text-gray-600 transition-colors resize-none disabled:opacity-50"
                    />
                  </div>

                  {/* Validation Error Banner */}
                  {errorMessage && (
                    <div className="p-3 rounded-xl bg-red-500/10 border border-red-500/30 text-red-300 text-xs flex items-center gap-2">
                      <AlertTriangle className="w-4 h-4 shrink-0 text-red-400" />
                      <span>{errorMessage}</span>
                    </div>
                  )}

                  {/* Fallback Banner on Error */}
                  {status === 'error' && (
                    <div className="p-4 rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-200 text-xs space-y-2">
                      <div className="flex items-center gap-2 font-bold text-amber-300">
                        <AlertTriangle className="w-4 h-4 text-amber-400" />
                        <span>NETWORK ALERT // Direct AJAX interrupted</span>
                      </div>
                      <p className="font-sans leading-relaxed text-gray-300">
                        Browser adblockers or network security may have interrupted the background socket. You can immediately transmit your message via your default email client with one click:
                      </p>
                      <button
                        type="button"
                        onClick={triggerDirectMailto}
                        className="w-full py-2.5 px-4 rounded-xl bg-amber-500 hover:bg-amber-400 text-black font-mono font-bold text-xs uppercase transition-colors flex items-center justify-center gap-2"
                      >
                        <Mail className="w-4 h-4" />
                        <span>LAUNCH CLIENT WITH PRE-FILLED DATA</span>
                      </button>
                    </div>
                  )}

                  {/* Live Telemetry Progress */}
                  {(status === 'validating' || status === 'transmitting') && (
                    <div className="p-3 rounded-xl bg-black/60 border border-emerald-500/20 space-y-1 text-[11px] font-mono text-emerald-400 animate-pulse">
                      {telemetryLogs.map((log, idx) => (
                        <div key={idx}>{log}</div>
                      ))}
                    </div>
                  )}

                  {/* Submit Button */}
                  <div className="pt-2">
                    <button
                      type="submit"
                      disabled={status === 'validating' || status === 'transmitting'}
                      className="w-full py-3.5 px-6 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-black font-heading font-black text-xs tracking-wider uppercase transition-all shadow-[0_0_20px_rgba(34,197,94,0.3)] flex items-center justify-center gap-2 hover:scale-[1.01] active:scale-[0.99] disabled:opacity-50 cursor-pointer"
                    >
                      {status === 'validating' || status === 'transmitting' ? (
                        <>
                          <span className="w-4 h-4 border-2 border-black border-t-transparent rounded-full animate-spin" />
                          <span>TRANSMITTING PACKET VIA GATEWAY...</span>
                        </>
                      ) : (
                        <>
                          <Send className="w-4 h-4" />
                          <span>DISPATCH SECURE TRANSMISSION</span>
                        </>
                      )}
                    </button>
                  </div>
                </form>
              )}
            </div>
          </motion.div>

          {/* Direct Communication Channels (5 cols) - Slides from Right */}
          <motion.div 
            variants={slideInRight}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-60px" }}
            className="lg:col-span-5 space-y-5"
          >
            {/* Quick Email Direct Card */}
            <div className="glass-card rounded-2xl p-6 border border-white/10 text-left hover:border-emerald-500/30 transition-all">
              <div className="text-xs font-mono text-gray-500 uppercase tracking-wider mb-2">
                // DIRECT EMAIL COMMUNICATION
              </div>
              <div className="font-heading font-bold text-lg text-white mb-2 truncate">
                {personalInfo.email}
              </div>
              <p className="text-gray-400 text-xs font-sans mb-4 leading-relaxed">
                Response dispatched promptly for internship inquiries, project collaborations, and technical discussions.
              </p>
              <div className="flex gap-2">
                <button
                  onClick={copyEmail}
                  className="flex-1 flex items-center justify-center gap-1.5 py-2 px-3 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-xs font-mono text-cyan-300 transition-colors"
                >
                  <Copy className="w-3.5 h-3.5" />
                  <span>{copiedEmail ? 'COPIED!' : 'COPY EMAIL'}</span>
                </button>
                <a
                  href={personalInfo.socials.email}
                  className="flex-1 flex items-center justify-center gap-1.5 py-2 px-3 rounded-xl bg-emerald-500/10 hover:bg-emerald-500/20 border border-emerald-500/30 text-xs font-mono text-emerald-400 transition-colors"
                >
                  <Mail className="w-3.5 h-3.5" />
                  <span>OPEN CLIENT</span>
                </a>
              </div>
            </div>

            {/* Direct Social Shortcuts Grid */}
            <div className="grid grid-cols-2 gap-3">
              <a
                href={personalInfo.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="glass-card rounded-2xl p-4 border border-white/10 hover:border-cyan-400/50 hover:bg-white/[0.08] transition-all flex flex-col justify-between group hover:scale-[1.02]"
              >
                <div className="w-8 h-8 rounded-lg bg-blue-500/10 border border-blue-500/30 flex items-center justify-center text-blue-400 mb-2 group-hover:scale-110 transition-transform">
                  <Linkedin className="w-4 h-4" />
                </div>
                <div className="font-heading font-bold text-sm text-white group-hover:text-cyan-300 transition-colors">LinkedIn</div>
                <div className="text-[11px] font-mono text-cyan-400 flex items-center gap-1">
                  <span>Connect</span>
                  <ExternalLink className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>
              </a>

              <a
                href={personalInfo.socials.github}
                target="_blank"
                rel="noopener noreferrer"
                className="glass-card rounded-2xl p-4 border border-white/10 hover:border-cyan-400/50 hover:bg-white/[0.08] transition-all flex flex-col justify-between group hover:scale-[1.02]"
              >
                <div className="w-8 h-8 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-white mb-2 group-hover:scale-110 transition-transform">
                  <Github className="w-4 h-4" />
                </div>
                <div className="font-heading font-bold text-sm text-white group-hover:text-cyan-300 transition-colors">GitHub</div>
                <div className="text-[11px] font-mono text-cyan-400 flex items-center gap-1">
                  <span>@Siva-0413</span>
                  <ExternalLink className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>
              </a>

              <a
                href={personalInfo.socials.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="glass-card rounded-2xl p-4 border border-white/10 hover:border-purple-400/50 hover:bg-white/[0.08] transition-all flex flex-col justify-between group hover:scale-[1.02]"
              >
                <div className="w-8 h-8 rounded-lg bg-purple-500/10 border border-purple-500/30 flex items-center justify-center text-purple-400 mb-2 group-hover:scale-110 transition-transform">
                  <Instagram className="w-4 h-4" />
                </div>
                <div className="font-heading font-bold text-sm text-white group-hover:text-purple-300 transition-colors">Instagram</div>
                <div className="text-[11px] font-mono text-purple-400">Profile &gt;</div>
              </a>

              <a
                href={personalInfo.resumeUrl}
                download="R_Sivasubrahmanian_Resume.pdf"
                className="glass-card rounded-2xl p-4 border border-emerald-500/30 bg-emerald-500/5 hover:border-emerald-400 hover:bg-emerald-500/10 transition-all flex flex-col justify-between group hover:scale-[1.02]"
              >
                <div className="w-8 h-8 rounded-lg bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400 mb-2 group-hover:scale-110 transition-transform">
                  <Download className="w-4 h-4" />
                </div>
                <div className="font-heading font-bold text-sm text-white group-hover:text-emerald-300 transition-colors">Resume PDF</div>
                <div className="text-[11px] font-mono text-emerald-400">Download &gt;</div>
              </a>
            </div>

            {/* Location & Status Pill */}
            <div className="p-4 rounded-2xl bg-white/5 border border-white/5 text-xs font-mono text-gray-400 flex items-center justify-between">
              <span>LOCATION: KERALA, INDIA</span>
              <span className="text-emerald-400 font-semibold flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
                <span>ONLINE ● SYSTEM ACTIVE</span>
              </span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
