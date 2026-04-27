/* =========================================================
   Private Credit AI — Chatbot Widget
   Button-only decision tree, no free text input.
   Pre-fills main lead form and scrolls to it on completion.
   ========================================================= */

(function () {
  const TREE = {
    start: {
      msg: "What brings you here today?",
      options: [
        { label: "I manage a fund or lend capital", next: "lender" },
        { label: "I'm looking for capital",          next: "borrower" },
        { label: "I'm a broker or advisor",          next: "advisor_end" },
        { label: "Just exploring",                   next: "exploring" },
      ],
    },
    lender: {
      msg: "What's your primary focus right now?",
      options: [
        { label: "Find better deal flow",        next: "end", role: "Fund Manager", interest: "Deal Sourcing" },
        { label: "Automate due diligence",        next: "end", role: "Fund Manager", interest: "Due Diligence Automation" },
        { label: "Monitor my portfolio",          next: "end", role: "Fund Manager", interest: "Portfolio Monitoring" },
      ],
    },
    borrower: {
      msg: "What type of financing are you seeking?",
      options: [
        { label: "SME / mid-market",     next: "end", role: "Borrower", interest: "General" },
        { label: "Real estate",          next: "end", role: "Borrower", interest: "General" },
        { label: "Sponsor-backed",       next: "end", role: "Borrower", interest: "General" },
      ],
    },
    advisor_end: {
      msg: null,
      action: { role: "Advisor", interest: "General" },
    },
    exploring: {
      msg: "Here's what Private Credit AI does:",
      info: [
        "Surfaces qualified deal opportunities before they reach the market",
        "Automates credit memo generation from raw financials and data rooms",
        "Monitors covenants and portfolio health in real time",
      ],
      cta: "See how it works",
    },
    end: {
      msg: "Great — let's get you set up. We'll pre-fill the form for you.",
    },
  };

  let widget, body;
  let currentRole = null;
  let currentInterest = null;

  function init() {
    injectHTML();
    widget = document.getElementById('chatbot-widget');
    body   = document.getElementById('chatbot-body');

    document.getElementById('chatbot-trigger').addEventListener('click', open);
    document.getElementById('chatbot-close').addEventListener('click', close);

    render('start');
  }

  function open() {
    widget.classList.add('open');
  }

  function close() {
    widget.classList.remove('open');
  }

  function render(nodeKey, prefillNow) {
    const node = TREE[nodeKey];
    if (!node) return;

    /* Immediate action nodes (no message, just pre-fill + close) */
    if (node.action) {
      triggerCompletion(node.action.role, node.action.interest);
      return;
    }

    body.innerHTML = '';

    /* Message */
    if (node.msg) {
      const msgEl = document.createElement('p');
      msgEl.className = 'chatbot-msg';
      msgEl.textContent = node.msg;
      body.appendChild(msgEl);
    }

    /* Info list (exploring branch) */
    if (node.info) {
      const info = document.createElement('div');
      info.className = 'chatbot-info';
      const ul = document.createElement('ul');
      node.info.forEach(item => {
        const li = document.createElement('li');
        li.textContent = item;
        ul.appendChild(li);
      });
      info.appendChild(ul);

      if (node.cta) {
        const link = document.createElement('a');
        link.className = 'chatbot-link';
        link.href = '#get-access';
        link.textContent = node.cta + ' →';
        link.addEventListener('click', (e) => {
          e.preventDefault();
          close();
          if (typeof scrollToForm === 'function') scrollToForm();
        });
        info.appendChild(link);
      }

      body.appendChild(info);
      return;
    }

    /* End node — trigger completion */
    if (nodeKey === 'end') {
      const msgEl = document.createElement('p');
      msgEl.className = 'chatbot-msg';
      msgEl.textContent = node.msg;
      body.appendChild(msgEl);

      setTimeout(() => {
        triggerCompletion(currentRole, currentInterest);
      }, 900);
      return;
    }

    /* Option buttons */
    if (node.options) {
      const opts = document.createElement('div');
      opts.className = 'chatbot-options';

      node.options.forEach(opt => {
        const btn = document.createElement('button');
        btn.className = 'chatbot-btn';
        btn.textContent = opt.label;
        btn.addEventListener('click', () => {
          if (opt.role)     currentRole     = opt.role;
          if (opt.interest) currentInterest = opt.interest;
          render(opt.next);
        });
        opts.appendChild(btn);
      });

      body.appendChild(opts);
    }
  }

  function triggerCompletion(role, interest) {
    body.innerHTML = '';
    const msg = document.createElement('p');
    msg.className = 'chatbot-msg';
    msg.textContent = 'Taking you to the form now…';
    body.appendChild(msg);

    setTimeout(() => {
      close();
      if (typeof prefillForm  === 'function') prefillForm(role, interest);
      if (typeof scrollToForm === 'function') scrollToForm();
    }, 600);
  }

  function injectHTML() {
    const triggerBtn = document.createElement('button');
    triggerBtn.id = 'chatbot-trigger';
    triggerBtn.className = 'chatbot-trigger';
    triggerBtn.setAttribute('aria-label', 'Open assistant');
    triggerBtn.innerHTML = `
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none"
           stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
      </svg>`;

    const widgetEl = document.createElement('div');
    widgetEl.id = 'chatbot-widget';
    widgetEl.className = 'chatbot-widget';
    widgetEl.setAttribute('role', 'dialog');
    widgetEl.setAttribute('aria-label', 'Assistant');
    widgetEl.innerHTML = `
      <div class="chatbot-head">
        <div>
          <h4>Private Credit AI</h4>
          <p>How can we help?</p>
        </div>
        <button id="chatbot-close" class="chatbot-close" aria-label="Close">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none"
               stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <line x1="18" y1="6" x2="6" y2="18"/>
            <line x1="6" y1="6" x2="18" y2="18"/>
          </svg>
        </button>
      </div>
      <div id="chatbot-body" class="chatbot-body"></div>`;

    document.body.appendChild(triggerBtn);
    document.body.appendChild(widgetEl);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
