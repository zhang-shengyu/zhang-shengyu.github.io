const language = document.querySelector('#language')
const labels = document.querySelectorAll('[data-zh]')
labels.forEach(el => el.dataset.en = el.textContent)
language.onclick = () => {
  const zh = document.documentElement.lang === 'en'
  document.documentElement.lang = zh ? 'zh-CN' : 'en'
  language.textContent = zh ? 'EN' : '中文'
  labels.forEach(el => el.textContent = zh ? el.dataset.zh : el.dataset.en)
}
const filters = document.querySelectorAll('.filters button')
filters.forEach((button,i) => button.onclick = () => {
  filters.forEach(b => b.setAttribute('aria-pressed', b === button))
  document.querySelectorAll('article').forEach(row => row.hidden = i === 1 && !row.querySelector('.code'))
})
