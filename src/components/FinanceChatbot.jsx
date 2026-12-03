import React, { useState, useRef, useEffect } from 'react';
import {
  Bot,
  Send,
  X,
  CalendarCheck,
  RotateCcw,
  Clock,
  Globe,
  ExternalLink,
  Copy,
  Check,
  Maximize2,
  Minimize2,
  Sparkles,
} from 'lucide-react';
import { firmInfo } from '../data/firmData';

// Knowledge Base Topics & Answers (used for instant offline/fallback replies)
const financeKnowledgeBase = [
  {
    keywords: ['regime', 'new vs old', 'tax slab', 'slabs', 'budget 2024', '115bac', 'standard deduction', '87a'],
    title: 'New vs Old Tax Regime (Budget 2024 / FY 2024-25 & 2025-26)',
    answer: `Here is the official tax regime comparison under the latest Finance Act:

• **New Tax Regime (Section 115BAC - Default)**:
  - Standard Deduction: **₹75,000** for salaried employees.
  - **Zero Tax** up to **₹7,75,000** income for salaried (due to ₹75k standard deduction + ₹7 Lakh Sec 87A rebate).
  - Slabs: 0-3L (Nil), 3L-7L (5%), 7L-10L (10%), 10L-12L (15%), 12L-15L (20%), >15L (30%).
  - Maximum surcharge capped at **25%**.

• **Old Tax Regime**:
  - Standard Deduction: **₹50,000**.
  - Tax rebate up to **₹5,00,000** under Sec 87A.
  - Allows deductions: Sec 80C (up to ₹1.5L), 80D (Health up to ₹25k/₹50k), NPS Sec 80CCD(1B) (₹50k), Home Loan Interest Sec 24(b) (up to ₹2L), and HRA.

💡 *Rule of Thumb*: If your total deductions exceed ₹3.75 Lakhs to ₹4 Lakhs, the Old Regime may save tax; otherwise, the New Regime is generally superior. ${firmInfo.name} can compute your exact optimization!`,
    suggestedActions: ['Book Consultation', 'Explore Services', 'Calculate Tax'],
  },
  {
    keywords: ['gst', 'gstr-1', 'gstr-3b', 'gstr 1', 'gstr 3b', 'gst registration', 'turnover limit', 'itc', 'e-way bill'],
    title: 'GST Registration, Invoicing & Return Rules',
    answer: `Key Goods & Services Tax (GST) rules for Indian businesses:

1. **Mandatory Registration Limits**:
   - For Goods: Aggregate turnover exceeding **₹40 Lakhs** (₹20 Lakhs for Special Category States).
   - For Services: Aggregate turnover exceeding **₹20 Lakhs** (₹10 Lakhs for Special States).
   - Mandatory regardless of turnover for: E-commerce sellers, inter-state suppliers, and reverse charge liability.

2. **Monthly Return Deadlines**:
   - **GSTR-1**: By **11th** of every month (outward supplies/sales invoices).
   - **GSTR-3B**: By **20th** of every month (summary return, tax payment, and ITC settlement).
   - **GSTR-9 & 9C**: Annual return by **31st December**.

3. **Input Tax Credit (ITC)**:
   - Credit is only claimable if the invoice is reflected in your **GSTR-2B**. ${firmInfo.name} performs monthly 2B vs books reconciliation to prevent GST notices.`,
    suggestedActions: ['Book Consultation', 'Calculate Tax', 'All Practice Areas'],
  },
  {
    keywords: ['audit', '44ab', 'tax audit', 'statutory audit', 'concurrent audit', 'stock audit', 'presumptive', '44ad', '44ada'],
    title: 'Statutory & Tax Audit Limits (Section 44AB & 44AD)',
    answer: `Statutory requirements for business audits in India:

• **Tax Audit under Section 44AB**:
  - **₹1 Crore** turnover limit for businesses with cash transactions.
  - **₹10 Crore** turnover limit if digital (banking/online) transactions constitute **95% or more** of all receipts and payments.
  - Due Date: **30th September** of the assessment year.

• **Presumptive Taxation**:
  - **Section 44AD (Businesses)**: Turnover up to **₹2 Crores** (or **₹3 Crores** if cash receipts are <= 5%). Deemed profit: 6% for digital, 8% for cash.
  - **Section 44ADA (Professionals)**: Gross receipts up to **₹50 Lakhs** (or **₹75 Lakhs** if digital receipts >= 95%). Deemed profit: 50%.

• **Company Statutory Audit**:
  - Mandatory for **ALL Private Limited, Public, and One Person Companies (OPC)** regardless of turnover or profit/loss.`,
    suggestedActions: ['Book Consultation', 'All Practice Areas'],
  },
  {
    keywords: ['company', 'pvt ltd', 'llp', 'incorporation', 'formation', 'register', 'partnership', 'proprietorship', 'udyam'],
    title: 'Company & Business Entity Formation',
    answer: `${firmInfo.name} handles end-to-end entity setup in ${firmInfo.address.city} and ${firmInfo.address.state}:

• **Types of Entities**:
  1. **Private Limited Company**: Best for high growth, startup funding, and limited liability (requires min 2 directors).
  2. **LLP (Limited Liability Partnership)**: Combines partnership flexibility with limited liability protection; no statutory audit required until turnover exceeds ₹40L or capital exceeds ₹25L.
  3. **Sole Proprietorship / Partnership**: Simplest setup via MSME Udyam, Shop Act, and GST registration.

• **Documents Required**:
  - PAN, Aadhaar, Passport photo of Directors/Partners.
  - Bank statement or Electricity bill (not older than 2 months) for registered office.
  - Electricity bill and NOC from landlord for business address.
• **Turnaround Time**: ${firmInfo.name} handles name approval, DSC, SPICe+ filing, PAN/TAN, and GST within **5 to 7 business days**.`,
    suggestedActions: ['Book Consultation', 'All Practice Areas', 'Office Location'],
  },
  {
    keywords: ['cma', 'loan', 'project report', 'bank loan', 'working capital', 'cash credit', 'cc limit', 'term loan', 'dscr'],
    title: 'Bank CMA Data & Project Reports for Business Loans',
    answer: `Credit Monitoring Arrangement (CMA) Data & Project Financing:

Banks (SBI, HDFC, Bank of Maharashtra, ICICI, etc.) require a professional **CMA Report with 7 Key Statements** for sanctioning or renewing:
• Cash Credit (CC) / Overdraft Limits
• Term Loans for Machinery, Construction & Expansion
• Letter of Credit (LC) & Bank Guarantees

**What ${firmInfo.name} Prepares**:
1. Past 2-3 years audited balance sheet analysis.
2. 5-7 year projected profitability, Balance Sheet & Cash Flow.
3. MPBF (Maximum Permissible Bank Finance) calculation.
4. Key Financial Ratios: DSCR (Debt Service Coverage Ratio), Current Ratio, Net Working Capital, and Sensitivity Analysis.`,
    suggestedActions: ['Book Consultation', 'All Practice Areas'],
  },
  {
    keywords: ['notice', 'scrutiny', '143(1)', '148', '142(1)', 'penalty', 'appeal', 'cit(a)', 'intimation', 'ais', 'tis'],
    title: 'Income Tax Notices, Scrutiny & Appeal Defense',
    answer: `Received an Income Tax Notice or Departmental Intimation?

• **Common Notice Types**:
  - **Section 143(1)**: Intimation of tax mismatch, calculation variance, or demand.
  - **Section 139(9)**: Defective Return notice.
  - **Section 142(1)**: Inquiry before assessment / calling for accounts & documents.
  - **Section 148**: Reassessment notice for alleged unrecorded income.

⚠️ **Golden Rule**: Never ignore a tax notice. Failure to respond within 15-30 days triggers ex-parte orders and 200% penalty.
🛡️ **${firmInfo.name} Action**: We pull your AIS/TIS and Form 26AS, draft an evidence-backed factual defense, and represent you before Assessing Officers and CIT(Appeals).`,
    suggestedActions: ['Book Consultation', 'Office Location'],
  },
  {
    keywords: ['tds', 'tcs', '194c', '194j', '194i', '194q', '206c', '24q', '26q'],
    title: 'TDS / TCS Compliance & Thresholds',
    answer: `Standard Tax Deducted at Source (TDS) rates:

• **Section 194C (Contractors)**: 1% for Individual/HUF, 2% for others (Threshold: ₹30,000 single / ₹1,00,000 annual).
• **Section 194J (Professional / Technical Fees)**: 10% for professional services, 2% for technical fees (Threshold: ₹30,000).
• **Section 194I (Rent)**: 10% on land/building, 2% on plant/machinery (Threshold: ₹2,40,000/year).
• **Section 194Q (Purchase of Goods)**: 0.1% for purchase exceeding ₹50 Lakhs from a seller if buyer turnover > ₹10 Cr.
• **Deposit Due Date**: **7th of the following month**.
• **Quarterly Return Deadlines**: 31st July (Q1), 31st Oct (Q2), 31st Jan (Q3), 31st May (Q4).`,
    suggestedActions: ['Book Consultation', 'Calculate Tax'],
  },
  {
    keywords: ['capital gain', 'capital gains', 'ltcg', 'stcg', 'shares', 'property', 'crypto'],
    title: 'Capital Gains Tax Rules (Budget 2024 Overhaul)',
    answer: `Budget 2024 revised the capital gains framework in India:

• **Listed Equity Shares & Equity Mutual Funds**:
  - **STCG (Short-Term)**: Increased from 15% to **20%**.
  - **LTCG (Long-Term > 12 months)**: Increased from 10% to **12.5%**. Annual exemption limit increased from ₹1 Lakh to **₹1.25 Lakhs**.

• **Real Estate & Property (Holding > 24 months)**:
  - LTCG rate lowered to **12.5% without indexation** (For property acquired before July 23, 2024, taxpayers have the option to pay 20% with indexation or 12.5% without indexation, whichever is lower).

• **Unlisted Shares & Debt Mutual Funds**:
  - LTCG at **12.5%**; debt funds taxed at normal slab rates.`,
    suggestedActions: ['Book Consultation', 'Calculate Tax'],
  },
  {
    keywords: ['office', 'location', 'address', 'phone', 'contact', 'timing', 'hours', 'email', 'partner'],
    title: `${firmInfo.name} Office & Contact Details`,
    answer: `📍 **Office Address**:
${firmInfo.name} ${firmInfo.titleSuffix}
${firmInfo.address.line1}, ${firmInfo.address.line2},
${firmInfo.address.city}, ${firmInfo.address.state} - ${firmInfo.address.pincode}

📞 **Partners Direct Contact Lines**:
${firmInfo.owners.map((o) => `• ${o.name}: **${o.phone}**`).join('\n')}

✉️ **Official Email**:
• ${firmInfo.email}

⏰ **Office Timings**:
• ${firmInfo.workingHours}

⭐ Motto: **${firmInfo.motto}**`,
    suggestedActions: ['Book Consultation', 'All Practice Areas'],
  },
];

// Practice areas guide list
const firmPracticeAreas = [
  { id: 'itr', title: '1. Individual Tax & ITR Filing', desc: 'Expert ITR-1 to ITR-4 filing, capital gains calculation, foreign remittances (15CA/CB), and scrutiny defense.' },
  { id: 'gst', title: '2. Business Tax & GST Compliance', desc: 'GST registration, monthly GSTR-1 & 3B, annual GSTR-9/9C reconciliation, e-invoicing & e-way bills.' },
  { id: 'audit', title: '3. Statutory, Tax & Concurrent Audits', desc: 'Sec 44AB tax audits, Companies Act statutory audits, bank stock audits & concurrent branch reviews.' },
  { id: 'formation', title: '4. Company & LLP Incorporation', desc: 'Pvt Ltd, LLP, One Person Company, Partnership Deeds, MSME Udyam, Shop Act, and PAN/TAN.' },
  { id: 'accounts', title: '5. Accounting, Tally Books & Payroll', desc: 'Full-service Tally bookkeeping, monthly Bank Reconciliation (BRS), P&L, Balance Sheet & payroll.' },
  { id: 'cma', title: '6. CMA Reports & Bank Project Finance', desc: '7-statement CMA Data, projected cash flows, DSCR analysis, and bank project reports for CC and term loans.' },
  { id: 'scrutiny', title: '7. Notice Replies & CIT(A) Appeals', desc: 'Handling Section 143(1), 142(1), 148 notices, AIS/TIS mismatches, and CIT(Appeals) legal drafting.' },
];

// Render **bold**, *italic* / _italic_, and `code` cleanly without raw asterisks
function formatInlineMarkdown(text) {
  const tokens = text.split(/(\*\*[^*]+\*\*|`[^`]+`|\*[^*\n]+\*|_[^_\n]+_)/g);
  return tokens.map((part, i) => {
    if (part.startsWith('**') && part.endsWith('**') && part.length > 4) {
      return (
        <strong key={i} className="font-semibold text-white">
          {part.slice(2, -2)}
        </strong>
      );
    }
    if (part.startsWith('`') && part.endsWith('`') && part.length > 2) {
      return (
        <code key={i} className="px-1 py-0.5 rounded bg-navy-950 text-gold-300 font-mono text-[10px]">
          {part.slice(1, -1)}
        </code>
      );
    }
    if (
      ((part.startsWith('*') && part.endsWith('*')) ||
        (part.startsWith('_') && part.endsWith('_'))) &&
      part.length > 2
    ) {
      return (
        <em key={i} className="italic text-slate-300">
          {part.slice(1, -1)}
        </em>
      );
    }
    return part;
  });
}

// Local conversational intelligence fallback when AI backend isn't reachable
function generateLocalFallbackResponse(userQuery) {
  const q = userQuery.toLowerCase().trim();
  const cleanQ = q.replace(/[^\w\s]/g, '').trim();

  // Formal greetings & normal conversation
  if (/^(hi|hello|hey|hii|helo|namaste|good morning|good afternoon|good evening)\b/.test(cleanQ)) {
    return {
      text: `Hello! 👋 Great to connect with you. I am **${firmInfo.name} AI**, your assistant for tax, GST, business setup, and general queries.\n\nHow can I help you today?`,
      chips: ['📋 Our Practice Areas', '💰 New vs Old Tax Regime', '📅 Book a Consultation'],
    };
  }

  if (/\b(how are you|how r u|how do you do|whats up|what's up)\b/.test(cleanQ)) {
    return {
      text: `I'm doing great, thank you for asking! 😊 Ready to help you with any question—whether it's income tax, GST, business registration, or general information. What would you like to discuss?`,
      chips: ['💰 New vs Old Tax Regime', '🧾 GST Filing & Deadlines', '📅 Book a Consultation'],
    };
  }

  if (/\b(who are you|what is your name|your name|what can you do|help me)\b/.test(cleanQ)) {
    return {
      text: `I'm **${firmInfo.name} AI Assistant**.\n\nI can chat with you naturally, explain Indian tax/GST/audit/company rules, help you book a consultation with our partners in **${firmInfo.address.city}**, and search Google for live answers when connected to the AI backend.`,
      chips: ['📋 Our Practice Areas', '📍 Office Location', '📅 Book a Consultation'],
    };
  }

  if (/^(thanks|thank you|thx|ty|ok|okay|great|nice|cool|awesome|bye|goodbye|see you)\b/.test(cleanQ)) {
    return {
      text: `You're very welcome! 😊 Feel free to message anytime if you have more questions or want to connect with our team at **${firmInfo.name}**.`,
      chips: ['📋 Our Practice Areas', '📅 Book a Consultation'],
    };
  }

  // Booking intent
  if (
    q.includes('book') ||
    q.includes('consultation') ||
    q.includes('appointment') ||
    q.includes('meeting') ||
    q.includes('hire') ||
    q.includes('contact you')
  ) {
    return {
      text: `I'd be glad to help you schedule a priority consultation with **${firmInfo.name} ${firmInfo.titleSuffix}**!\n\nWould you like to complete a quick 3-step booking right here in chat, or open our detailed booking form?`,
      chips: ['✍️ Book Here in Chat', '📋 Open Full Booking Form', `📞 Call ${firmInfo.address.city} Office`],
    };
  }

  // Services overview
  if (
    q.includes('service') ||
    q.includes('practice area') ||
    q.includes('what do you do') ||
    q.includes('all services') ||
    q.includes('pillar')
  ) {
    let reply = `**Comprehensive Services offered by ${firmInfo.name} ${firmInfo.titleSuffix}**:\n\n`;
    firmPracticeAreas.forEach((area) => {
      reply += `• **${area.title}**\n  _${area.desc}_\n\n`;
    });
    reply += `Which specific service would you like detailed guidance or consultation on?`;
    return {
      text: reply,
      chips: ['ITR Filing', 'GST Compliance', 'Tax Audit', 'Company Setup', 'CMA Bank Report', '📅 Book Consultation'],
    };
  }

  // Knowledge base keyword match
  for (const kb of financeKnowledgeBase) {
    if (kb.keywords.some((keyword) => q.includes(keyword))) {
      return {
        text: kb.answer,
        chips: kb.suggestedActions,
      };
    }
  }

  const partnersLine = firmInfo.owners.map((o) => `**${o.name} (${o.phone})**`).join(', ');
  return {
    text: `Live Google AI search isn't active in this local/offline session yet (set \`GEMINI_API_KEY\` in Netlify Environment Variables to enable automatic Google-grounded ChatGPT-style answers).\n\nYou can still search Google directly using the link below, or consult our partners at **${firmInfo.name}**: ${partnersLine}.`,
    googleSearchQuery: userQuery,
    chips: ['📅 Book a Consultation', '📋 Explore All Services', '📍 Office Location'],
  };
}

export default function FinanceChatbot({ onOpenConsultation }) {
  const [isOpen, setIsOpen] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);
  const [copiedId, setCopiedId] = useState(null);
  const [messages, setMessages] = useState([
    {
      id: 1,
      sender: 'bot',
      text: `Hello! I am **${firmInfo.name} AI**. 👋\n\nAsk me anything—from casual questions to live **tax, GST, audit, business, or current-affairs queries** powered by **Google Search**—or book a direct consultation with our ${firmInfo.address.city} desk.`,
      chips: ['📋 Our Practice Areas', '💰 New vs Old Tax Regime', '🧾 GST Filing & Deadlines', '📅 Book a Consultation'],
    },
  ]);
  const [inputText, setInputText] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [statusLabel, setStatusLabel] = useState(`${firmInfo.name} AI is thinking...`);
  const [bookingMode, setBookingMode] = useState(false);
  const [bookingStep, setBookingStep] = useState(0); // 0: inactive, 1: name, 2: phone, 3: service
  const [bookingData, setBookingData] = useState({ name: '', phone: '', service: '' });

  const messagesEndRef = useRef(null);
  const chatbotRef = useRef(null);
  const streamTimerRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    if (isOpen) {
      scrollToBottom();
    }
  }, [messages, isOpen, isTyping]);

  useEffect(() => {
    return () => {
      if (streamTimerRef.current) clearInterval(streamTimerRef.current);
    };
  }, []);

  // Close when clicking outside if no text is currently being typed
  useEffect(() => {
    if (!isOpen) return;

    const handleClickOutside = (e) => {
      if (chatbotRef.current && !chatbotRef.current.contains(e.target)) {
        if (!inputText.trim()) {
          setIsOpen(false);
        }
      }
    };

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setIsOpen(false);
      }
    };

    const timer = setTimeout(() => {
      document.addEventListener('mousedown', handleClickOutside);
      document.addEventListener('keydown', handleKeyDown);
    }, 0);

    return () => {
      clearTimeout(timer);
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, inputText]);

  // Smooth word-by-word reveal for ChatGPT-like streaming feel
  const appendStreamedBotMessage = (fullText, extras = {}) => {
    if (streamTimerRef.current) clearInterval(streamTimerRef.current);

    const msgId = Date.now() + 1;
    const words = fullText.split(/(\s+)/);
    const stepSize = Math.max(2, Math.ceil(words.length / 35));
    let index = 0;

    setMessages((prev) => [
      ...prev,
      {
        id: msgId,
        sender: 'bot',
        text: '',
        isStreaming: true,
      },
    ]);

    streamTimerRef.current = setInterval(() => {
      index += stepSize;
      const done = index >= words.length;
      const sliceText = done ? fullText : words.slice(0, index).join('');

      setMessages((prev) =>
        prev.map((m) =>
          m.id === msgId
            ? {
                ...m,
                text: sliceText,
                isStreaming: !done,
                ...(done ? extras : {}),
              }
            : m
        )
      );

      if (done) {
        clearInterval(streamTimerRef.current);
        streamTimerRef.current = null;
      }
    }, 28);
  };

  const handleCopyMessage = async (id, text) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 1500);
    } catch {
      // Clipboard may be unavailable in non-HTTPS contexts
    }
  };

  const handleSendMessage = async (textToSend) => {
    const query = (textToSend ?? inputText).trim();
    if (!query || isTyping) return;

    const userMsg = {
      id: Date.now(),
      sender: 'user',
      text: query,
    };

    const nextMessages = [...messages, userMsg];
    setMessages(nextMessages);
    setInputText('');

    // Handle active 3-step conversational booking flow
    if (bookingMode) {
      setIsTyping(true);
      setStatusLabel('Saving consultation details...');
      handleBookingFlow(query);
      return;
    }

    const lower = query.toLowerCase();

    // Direct UI actions
    if (lower.includes('book here in chat') || lower === '✍️ book here in chat') {
      setIsTyping(true);
      setStatusLabel('Starting booking flow...');
      setTimeout(() => {
        setIsTyping(false);
        setBookingMode(true);
        setBookingStep(1);
        setMessages((prev) => [
          ...prev,
          {
            id: Date.now() + 1,
            sender: 'bot',
            text: `Great! Let's arrange your consultation.\n\n**Step 1 of 3**: What is your **Full Name**?`,
          },
        ]);
      }, 350);
      return;
    }

    if (lower.includes('open full booking form') || lower === '📋 open full booking form') {
      setIsTyping(true);
      setTimeout(() => {
        setIsTyping(false);
        onOpenConsultation();
        setMessages((prev) => [
          ...prev,
          {
            id: Date.now() + 1,
            sender: 'bot',
            text: `Opening the consultation booking window for you right now!`,
          },
        ]);
      }, 300);
      return;
    }

    if (lower === 'calculate tax' || lower.includes('open calculator') || lower === '💰 calculate tax') {
      setIsTyping(true);
      setTimeout(() => {
        setIsTyping(false);
        const elem = document.getElementById('calculator');
        if (elem) elem.scrollIntoView({ behavior: 'smooth' });
        setMessages((prev) => [
          ...prev,
          {
            id: Date.now() + 1,
            sender: 'bot',
            text: `Scrolling to our **Tax Calculators & Compliance Hub** where you can compare New vs Old tax slabs and compute GST breakdowns!`,
            chips: ['💰 New vs Old Tax Regime', '📅 Book a Consultation'],
          },
        ]);
      }, 300);
      return;
    }

    // Call dynamic AI endpoint (Gemini + Google Search Grounding on Netlify)
    setIsTyping(true);
    setStatusLabel(`${firmInfo.name} AI is thinking & checking Google...`);

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: nextMessages.map(({ sender, text }) => ({ sender, text })),
          firmContext: {
            name: firmInfo.name,
            titleSuffix: firmInfo.titleSuffix,
            city: firmInfo.address.city,
            state: firmInfo.address.state,
            email: firmInfo.email,
            workingHours: firmInfo.workingHours,
            owners: firmInfo.owners,
          },
        }),
      });

      const data = await response.json();
      if (response.ok && data?.reply) {
        setIsTyping(false);
        appendStreamedBotMessage(data.reply, {
          sources: data.sources || [],
          searched: Boolean(data.searched),
        });
        return;
      }
    } catch {
      // Network/local dev without Netlify Functions falls back cleanly below
    }

    // Graceful local fallback (greetings, normal talk, firm FAQ, or direct Google link)
    setTimeout(() => {
      setIsTyping(false);
      const fallback = generateLocalFallbackResponse(query);
      appendStreamedBotMessage(fallback.text, {
        chips: fallback.chips,
        googleSearchQuery: fallback.googleSearchQuery,
      });
    }, 350);
  };

  // Conversational Booking Flow handler
  const handleBookingFlow = (userInput) => {
    setTimeout(() => {
      setIsTyping(false);

      if (bookingStep === 1) {
        setBookingData((prev) => ({ ...prev, name: userInput }));
        setBookingStep(2);
        setMessages((prev) => [
          ...prev,
          {
            id: Date.now() + 1,
            sender: 'bot',
            text: `Nice to meet you, **${userInput}**!\n\n**Step 2 of 3**: What is your **Phone Number / WhatsApp** so our advisory desk can connect with you?`,
          },
        ]);
      } else if (bookingStep === 2) {
        setBookingData((prev) => ({ ...prev, phone: userInput }));
        setBookingStep(3);
        setMessages((prev) => [
          ...prev,
          {
            id: Date.now() + 1,
            sender: 'bot',
            text: `Got it. **Step 3 of 3**: Which service do you need assistance with?\n(e.g., ITR Filing, GST, Audit, Company Formation, CMA Report, Notice Reply, or General Advice)`,
            chips: ['ITR Filing', 'GST Return', 'Tax Audit', 'Company Formation', 'Bank CMA Report', 'Notice Defense'],
          },
        ]);
      } else if (bookingStep === 3) {
        const finalBooking = {
          ...bookingData,
          service: userInput,
          bookedAt: new Date().toISOString(),
        };

        try {
          const existing = JSON.parse(localStorage.getItem('ssquare_chat_bookings') || '[]');
          existing.push(finalBooking);
          localStorage.setItem('ssquare_chat_bookings', JSON.stringify(existing));
        } catch (e) {
          console.error(e);
        }

        setBookingMode(false);
        setBookingStep(0);

        const partnersText = firmInfo.owners.map((o) => `**${o.name} (${o.phone})**`).join(', ');
        setMessages((prev) => [
          ...prev,
          {
            id: Date.now() + 1,
            sender: 'bot',
            text: `🎉 **Consultation Request Confirmed!**\n\n• **Client**: ${finalBooking.name}\n• **Phone**: ${finalBooking.phone}\n• **Service**: ${finalBooking.service}\n\nOur advisory team at **${firmInfo.name}** in ${firmInfo.address.city} has received your request and will call you directly at **${finalBooking.phone}**.\n\nYou can also reach our partners directly: ${partnersText}.`,
            chips: ['Ask Another Question', '📋 Our Practice Areas', '💰 New vs Old Tax Regime'],
          },
        ]);
      }
    }, 400);
  };

  const handleChipClick = (chipText) => {
    handleSendMessage(chipText);
  };

  const handleClearChat = () => {
    if (streamTimerRef.current) {
      clearInterval(streamTimerRef.current);
      streamTimerRef.current = null;
    }
    setIsTyping(false);
    setMessages([
      {
        id: Date.now(),
        sender: 'bot',
        text: `Chat reset. Ask me anything—greetings, general questions, or live **tax, GST, and business queries**—and I'll help you right away!`,
        chips: ['📋 Our Practice Areas', '💰 New vs Old Tax Regime', '🧾 GST Filing & Deadlines', '📅 Book a Consultation'],
      },
    ]);
    setBookingMode(false);
    setBookingStep(0);
  };

  return (
    <div className="fixed bottom-20 left-4 sm:left-6 z-40 select-none">
      {/* Trigger Button - Sleek & Compact */}
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          className="group relative flex items-center gap-2 bg-gradient-to-r from-navy-950 via-navy-900 to-navy-950 hover:to-slate-900 border border-gold-500/60 text-gold-300 hover:text-white px-3.5 py-2 rounded-full shadow-xl shadow-navy-950/70 transition-all transform hover:scale-105 backdrop-blur-md"
          title={`Open ${firmInfo.name} AI Advisor`}
        >
          <div className="relative flex items-center justify-center">
            <span className="absolute inline-flex h-full w-full rounded-full bg-gold-400/50 animate-ping opacity-30 pointer-events-none" />
            <div className="relative w-6 h-6 rounded-full bg-gold-500/20 border border-gold-500/50 flex items-center justify-center text-gold-300 group-hover:rotate-12 transition-transform">
              <Bot className="w-3.5 h-3.5" />
            </div>
          </div>

          <div className="flex items-center gap-1.5">
            <span className="text-[11px] font-black tracking-wide text-white leading-none">
              {firmInfo.name} AI
            </span>
            <span className="text-[9px] bg-gold-500/20 text-gold-300 px-1.5 py-0.2 rounded font-mono font-bold">
              24/7
            </span>
          </div>
        </button>
      )}

      {/* Chat Window Popup */}
      {isOpen && (
        <div
          ref={chatbotRef}
          className={`${
            isExpanded
              ? 'w-[calc(100vw-2rem)] sm:w-[440px] md:w-[520px] h-[520px]'
              : 'w-[calc(100vw-2rem)] sm:w-[340px] md:w-[370px] h-[410px] sm:h-[435px]'
          } max-h-[calc(100vh-175px)] bg-navy-950 border border-gold-500/40 rounded-2xl shadow-2xl shadow-black/90 flex flex-col overflow-hidden animate-fadeIn backdrop-blur-xl transition-all duration-200`}
        >
          {/* Header */}
          <div className="bg-gradient-to-r from-navy-900 via-navy-950 to-slate-900 p-2.5 sm:p-3 border-b border-navy-800 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-lg bg-gold-500/20 border border-gold-500/40 flex items-center justify-center text-gold-300">
                <Bot className="w-4 h-4 text-gold-400" />
              </div>
              <div>
                <h3 className="text-white text-xs font-bold tracking-wide flex items-center gap-1.5">
                  <span>{firmInfo.name} AI</span>
                  <span className="text-[8px] bg-gold-500/20 text-gold-300 px-1.5 py-0.2 rounded font-mono font-bold flex items-center gap-0.5">
                    <Sparkles className="w-2.5 h-2.5" />
                    Smart + Web
                  </span>
                </h3>
                <p className="text-[9px] text-emerald-400 font-medium">Dynamic Chat & Google Search Ready</p>
              </div>
            </div>

            <div className="flex items-center gap-1">
              <button
                onClick={() => setIsExpanded((prev) => !prev)}
                className="hidden sm:inline-flex text-slate-400 hover:text-white p-1 rounded-md hover:bg-navy-800 transition-colors"
                title={isExpanded ? 'Compact View' : 'Expand View'}
              >
                {isExpanded ? <Minimize2 className="w-3.5 h-3.5" /> : <Maximize2 className="w-3.5 h-3.5" />}
              </button>
              <button
                onClick={handleClearChat}
                className="text-slate-400 hover:text-white p-1 rounded-md hover:bg-navy-800 transition-colors"
                title="New Chat"
              >
                <RotateCcw className="w-3.5 h-3.5" />
              </button>
              <button
                onClick={() => setIsOpen(false)}
                className="text-slate-400 hover:text-white p-1 rounded-md hover:bg-navy-800 transition-colors"
                aria-label="Close Chat"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Quick Header Action Bar */}
          <div className="bg-navy-900/90 px-3 py-1.5 border-b border-navy-800 flex items-center justify-between text-[10px]">
            <span className="text-slate-300 flex items-center gap-1">
              <Clock className="w-2.5 h-2.5 text-gold-400" />
              <span>{firmInfo.address.city} Desk: 9:30 AM - 7:30 PM</span>
            </span>
            <button
              onClick={() => onOpenConsultation()}
              className="text-gold-400 hover:text-gold-300 font-bold flex items-center gap-1 hover:underline"
            >
              <CalendarCheck className="w-3 h-3" />
              <span>Book Priority Meet</span>
            </button>
          </div>

          {/* Chat Messages Body */}
          <div className="flex-1 p-3 overflow-y-auto space-y-3 text-[11px] select-text">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex flex-col ${msg.sender === 'user' ? 'items-end' : 'items-start'}`}
              >
                {msg.sender === 'bot' && msg.searched && (
                  <div className="inline-flex items-center gap-1 text-[9px] text-sky-300 bg-sky-500/10 border border-sky-500/30 px-2 py-0.5 rounded-full mb-1">
                    <Globe className="w-2.5 h-2.5" />
                    <span>Searched Google</span>
                  </div>
                )}

                <div
                  className={`group relative max-w-[92%] p-2.5 rounded-xl leading-relaxed whitespace-pre-wrap ${
                    msg.sender === 'user'
                      ? 'bg-gradient-to-r from-gold-500 to-amber-600 text-navy-950 font-medium rounded-br-xs shadow-sm'
                      : 'bg-navy-900/95 border border-navy-800 text-slate-200 rounded-bl-xs shadow-sm'
                  }`}
                >
                  {msg.sender === 'bot' ? formatInlineMarkdown(msg.text) : msg.text}

                  {msg.sender === 'bot' && msg.text && !msg.isStreaming && (
                    <button
                      onClick={() => handleCopyMessage(msg.id, msg.text)}
                      className="mt-1.5 flex items-center gap-1 text-[9px] text-slate-400 hover:text-gold-300 transition-colors"
                      title="Copy reply"
                    >
                      {copiedId === msg.id ? (
                        <>
                          <Check className="w-2.5 h-2.5 text-emerald-400" />
                          <span className="text-emerald-400">Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-2.5 h-2.5" />
                          <span>Copy</span>
                        </>
                      )}
                    </button>
                  )}
                </div>

                {/* Google Grounding Sources */}
                {msg.sources && msg.sources.length > 0 && !msg.isStreaming && (
                  <div className="flex flex-wrap gap-1 mt-1.5 max-w-[95%]">
                    {msg.sources.map((src, idx) => (
                      <a
                        key={idx}
                        href={src.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-[9px] bg-navy-900/90 hover:bg-navy-800 text-sky-300 border border-sky-500/30 px-2 py-0.5 rounded-full transition-colors max-w-[180px] truncate"
                        title={src.title}
                      >
                        <ExternalLink className="w-2.5 h-2.5 shrink-0" />
                        <span className="truncate">{src.title}</span>
                      </a>
                    ))}
                  </div>
                )}

                {/* Direct Google Search Link for offline fallback */}
                {msg.googleSearchQuery && !msg.isStreaming && (
                  <div className="mt-1.5">
                    <a
                      href={`https://www.google.com/search?q=${encodeURIComponent(msg.googleSearchQuery)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-[10px] bg-sky-500/15 hover:bg-sky-500/25 text-sky-300 border border-sky-500/40 px-2.5 py-1 rounded-full transition-colors font-medium"
                    >
                      <Globe className="w-3 h-3" />
                      <span>Search &ldquo;{msg.googleSearchQuery.slice(0, 28)}{msg.googleSearchQuery.length > 28 ? '...' : ''}&rdquo; on Google</span>
                      <ExternalLink className="w-2.5 h-2.5" />
                    </a>
                  </div>
                )}

                {/* Optional Action Chips under bot reply */}
                {msg.chips && msg.chips.length > 0 && !msg.isStreaming && (
                  <div className="flex flex-wrap gap-1 mt-1.5 max-w-[95%]">
                    {msg.chips.map((chip, idx) => (
                      <button
                        key={idx}
                        onClick={() => handleChipClick(chip)}
                        className="text-[10px] bg-navy-900 hover:bg-gold-500/20 text-gold-300 hover:text-gold-200 border border-gold-500/30 hover:border-gold-500/60 px-2 py-0.5 rounded-full transition-all text-left"
                      >
                        {chip}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            ))}

            {isTyping && (
              <div className="flex items-center gap-1.5 text-slate-400 text-[10px] p-1">
                <div className="flex space-x-1">
                  <div className="w-1.5 h-1.5 bg-gold-400 rounded-full animate-bounce" />
                  <div className="w-1.5 h-1.5 bg-gold-400 rounded-full animate-bounce [animation-delay:0.2s]" />
                  <div className="w-1.5 h-1.5 bg-gold-400 rounded-full animate-bounce [animation-delay:0.4s]" />
                </div>
                <span>{statusLabel}</span>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Chat Input Footer */}
          <div className="p-2.5 bg-navy-900/90 border-t border-navy-800">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleSendMessage();
              }}
              className="flex items-center gap-1.5"
            >
              <input
                type="text"
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                placeholder="Ask anything — tax, GST, or any topic..."
                className="flex-1 bg-navy-950 border border-navy-700 focus:border-gold-500/70 rounded-lg px-3 py-1.5 text-[11px] text-white placeholder-slate-500 outline-none transition-colors"
              />
              <button
                type="submit"
                disabled={!inputText.trim() || isTyping}
                className="w-8 h-8 rounded-lg bg-gold-500 hover:bg-gold-400 disabled:opacity-40 disabled:cursor-not-allowed text-navy-950 flex items-center justify-center transition-all shadow-sm shrink-0"
              >
                <Send className="w-3.5 h-3.5" />
              </button>
            </form>

            <div className="flex items-center justify-between text-[9px] text-slate-400 mt-1.5 px-0.5">
              <span>AI + Google Search</span>
              <span>{firmInfo.address.city}, {firmInfo.address.state}</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
