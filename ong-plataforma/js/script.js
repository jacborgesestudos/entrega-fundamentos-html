// script.js - máscaras e validação simples

document.addEventListener('DOMContentLoaded', () => {
  const cpfInput = document.querySelector('#cpf');
  const telInput = document.querySelector('#telefone');
  const cepInput = document.querySelector('#cep');
  const form = document.querySelector('#registerForm');
  const formMessage = document.querySelector('#formMessage');

  if (cpfInput) {
    cpfInput.addEventListener('input', e => {
      let v = e.target.value.replace(/\D/g, '');
      if (v.length > 11) v = v.slice(0,11);
      v = v.replace(/(\d{3})(\d)/, '$1.$2');
      v = v.replace(/(\d{3})(\d)/, '$1.$2');
      v = v.replace(/(\d{3})(\d{1,2})$/, '$1-$2');
      e.target.value = v;
    });
  }

  if (telInput) {
    telInput.addEventListener('input', e => {
      let v = e.target.value.replace(/\D/g, '');
      if (v.length > 11) v = v.slice(0,11);
      if (v.length > 10) {
        v = v.replace(/^(\d{2})(\d{5})(\d{4}).*/, '($1) $2-$3');
      } else if (v.length > 6) {
        v = v.replace(/^(\d{2})(\d{4})(\d{0,4}).*/, '($1) $2-$3');
      } else if (v.length > 2) {
        v = v.replace(/^(\d{2})(\d+)/, '($1) $2');
      } else {
        v = v.replace(/^(\d*)/, '($1');
      }
      e.target.value = v;
    });
  }

  if (cepInput) {
    cepInput.addEventListener('input', e => {
      let v = e.target.value.replace(/\D/g, '').slice(0,8);
      if (v.length > 5) v = v.replace(/^(\d{5})(\d+)/, '$1-$2');
      e.target.value = v;
    });

    cepInput.addEventListener('blur', async e => {
      const cep = e.target.value.replace(/\D/g,'');
      if (cep.length === 8) {
        if (cep.startsWith('010')) {
          document.querySelector('#cidade').value = 'São Paulo';
          document.querySelector('#estado').value = 'SP';
          document.querySelector('#endereco').value = 'Exemplo de logradouro';
        }
      }
    });
  }

  function validarCPF(cpf) {
    cpf = cpf.replace(/\D/g,'');
    if (cpf.length !== 11 || /^(\d)\1+$/.test(cpf)) return false;
    const calc = (t) => {
      let sum = 0;
      for (let i = 0; i < t - 1; i++) sum += parseInt(cpf.charAt(i)) * (t - i);
      const d = 11 - (sum % 11);
      return d >= 10 ? 0 : d;
    };
    return calc(10) === parseInt(cpf.charAt(9)) && calc(11) === parseInt(cpf.charAt(10));
  }

  if (form) {
    form.addEventListener('submit', (ev) => {
      ev.preventDefault();
      formMessage.textContent = '';

      const nome = form.nome.value.trim();
      const email = form.email.value.trim();
      const cpf = form.cpf.value.trim();
      const telefone = form.telefone.value.trim();

      if (nome.length < 3) {
        formMessage.textContent = 'Por favor, informe seu nome completo.';
        return;
      }
      if (!/^\S+@\S+\.\S+$/.test(email)) {
        formMessage.textContent = 'E-mail inválido.';
        return;
      }
      if (!validarCPF(cpf)) {
        formMessage.textContent = 'CPF inválido.';
        return;
      }
      if (telefone.replace(/\D/g,'').length < 10) {
        formMessage.textContent = 'Telefone inválido.';
        return;
      }

      formMessage.style.color = 'green';
      formMessage.textContent = 'Cadastro validado! Enviando dados...';

      setTimeout(() => {
        formMessage.textContent = 'Cadastro enviado com sucesso. Obrigado!';
        form.reset();
      }, 1000);
    });
  }
});