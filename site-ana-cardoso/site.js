const all=s=>document.querySelectorAll(s), dialog=document.querySelector('dialog')
all('.end').forEach(e=>e.textContent=[dados.endereco,dados.cidadeUF].filter(Boolean).join(' · '))
all('.crp').forEach(e=>e.textContent=dados.crp?'CRP '+dados.crp:'')
document.querySelector('#hora').textContent=dados.horarios
const numero=dados.whatsapp.replace(/\D/g,'')
document.querySelector('#tel').textContent=numero?'WhatsApp +'+numero:''
all('[data-contato]').forEach(b=>b.onclick=()=>{
const assunto=b.dataset.contato.toLowerCase()
const msg='Olá, Ana! '+(assunto.includes('infantil')?'Gostaria de conhecer o atendimento infantil em ABA.':assunto.includes('psicoterapia')?'Gostaria de saber mais sobre a psicoterapia para adultos.':/agendar|horários/.test(assunto)?'Quais são os horários disponíveis para uma consulta?':'Conheci seu trabalho pelo site e gostaria de tirar algumas dúvidas.')
if(/^55\d{10,11}$/.test(numero))location.assign('https://wa.me/'+numero+'?text='+encodeURIComponent(msg))
else{dialog.querySelector('p').textContent=msg;dialog.showModal()}
})
if('IntersectionObserver' in window){
const obs=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('viu');obs.unobserve(e.target)}}),{rootMargin:'0px 0px -6%'})
all('section:not(.hero)').forEach(s=>obs.observe(s))
}
