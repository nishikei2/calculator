/*
  app.js
  - Manages calculator state and UI interactions.
  - Blocks:
    * DOM bindings and state
    * Display updater
    * Input sanitization
    * Safe evaluation
    * Click handler for keys
    * Keyboard support
*/
(function(){
  // DOM bindings and state
  const display = document.getElementById('display');
  let expr = '';

  // Display updater: writes the current expression or result into the display area
  function updateDisplay(v){
    display.textContent = v || '0';
  }

  // Input sanitization: allow digits, operators, parentheses, decimal point and spaces
  function sanitize(input){
    if(/^[0-9+\-*/().\s]+$/.test(input)) return input;
    throw new Error('Invalid expression');
  }

  // Evaluation: normalize unicode operators, sanitize, then evaluate safely
  function safeEval(input){
    const s = sanitize(input);
    // replace unicode minus and division/multiply with JS operators
    const normalized = s.replace(/×/g,'*').replace(/÷/g,'/').replace(/−/g,'-');
    return Function('return ('+normalized+')')();
  }

  document.querySelector('.keys').addEventListener('click', e=>{
    const btn = e.target.closest('button');
    if(!btn) return;
    const val = btn.dataset.value;
    const action = btn.dataset.action;

    if(action === 'clear'){
      expr = '';
      updateDisplay('0');
      return;
    }
    if(action === 'clear-entry'){
      // remove the current trailing entry (digits and decimal) but keep previous expression
      expr = expr.replace(/[0-9.]+$/,'');
      updateDisplay(expr || '0');
      return;
    }
    if(action === 'back'){
      expr = expr.slice(0,-1);
      updateDisplay(expr || '0');
      return;
    }
    if(action === 'equals'){
      try{
        const result = safeEval(expr || '0');
        expr = String(result);
        updateDisplay(expr);
      }catch(err){
        updateDisplay('Error');
        expr = '';
      }
      return;
    }

    // regular key
    if(val){
      // prevent multiple leading zeros
      if(expr === '0' && val === '0') return;
      expr += val;
      updateDisplay(expr);
    }
  });

  // keyboard support
  window.addEventListener('keydown', e=>{
    if(e.key === 'Enter'){
      e.preventDefault();
      document.querySelector('[data-action="equals"]').click();
      return;
    }
    if(e.key === 'Backspace'){
      e.preventDefault();
      document.querySelector('[data-action="back"]').click();
      return;
    }
    if(e.key === 'Escape'){
      e.preventDefault();
      document.querySelector('[data-action="clear"]').click();
      return;
    }
    if(/^[0-9+\-/*().]$/.test(e.key)){
      e.preventDefault();
      const btn = document.querySelector(`[data-value="${e.key}"]`);
      if(btn) btn.click();
      else{ expr += e.key; updateDisplay(expr); }
    }
  });
})();
