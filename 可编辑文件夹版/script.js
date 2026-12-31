const menuToggle = document.getElementById('menuToggle');
const nav = document.getElementById('nav');
menuToggle.addEventListener('click', () => {
  const opened = nav.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(opened));
  menuToggle.textContent = opened ? '✕' : '☰';
});
nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  nav.classList.remove('open');
  menuToggle.setAttribute('aria-expanded', 'false');
  menuToggle.textContent = '☰';
}));

const form = document.getElementById('briefForm');
const result = document.getElementById('formResult');
form.addEventListener('submit', event => {
  event.preventDefault();
  const type = document.getElementById('projectType').value;
  const desc = document.getElementById('projectDesc').value.trim();
  const format = document.getElementById('deliverable').value.trim() || '未指定';
  if (!type || !desc) return;
  result.hidden = false;
  result.textContent = `需求摘要（仅本页面预览）\\n项目类型：${type}\\n项目描述：${desc}\\n交付格式：${format}\\n\\n当前为静态演示版本，内容没有发送给任何人，也没有保存到服务器。请由监护人确认合作与收款安排后，再启用正式的安全提交系统。`;
});
