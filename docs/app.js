
const md = document.getElementById('md');
const out = document.getElementById('out');
md.addEventListener('input',()=>{out.innerHTML = marked.parse(md.value)});
md.value = '# Hello

- Live Markdown preview' ;
out.innerHTML = marked.parse(md.value);
