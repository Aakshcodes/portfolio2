;(() => {
  const $ = (selector, parent = document) => parent.querySelector(selector)
  const all = (selector, parent = document) => [...parent.querySelectorAll(selector)]
  const reduce = matchMedia('(prefers-reduced-motion: reduce)')
  // The same anchors work on a static host and directly from a downloaded folder.
  if (location.protocol.startsWith('http')) {
    for (const link of all('a[href*="index.html"]')) {
      const address = new URL(link.href)
      if (address.origin === location.origin) {
        address.pathname = address.pathname.replace(/index\.html$/, '')
        link.href = address
      }
    }
  }
  const clock = new Intl.DateTimeFormat('en-GB', {
    timeZone: document.body.dataset.timezone,
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hourCycle: 'h23',
  })
  function tick() {
    const date = new Date()
    for (const el of all('[data-clock]')) {
      el.textContent = clock.format(date)
      el.dateTime = date.toISOString()
    }
  }
  tick()
  setInterval(tick, 1000)

  const menu = $('#mobile-nav'),
    toggle = $('.menu-switch')
  function setMenu(value) {
    toggle.setAttribute('aria-expanded', String(value))
    $('span', toggle).textContent = value ? 'Close' : 'Menu'
    menu.hidden = !value
    document.documentElement.classList.toggle('menu-open', value)
    $('main').inert = $('footer').inert = value
  }
  toggle.addEventListener('click', () => setMenu(menu.hidden))
  for (const a of all('header a')) a.addEventListener('click', () => setMenu(false))
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !menu.hidden) {
      setMenu(false)
      toggle.focus()
    }
  })
  matchMedia('(max-width:809px)').addEventListener('change', () => setMenu(false))
  const visible = new IntersectionObserver((items) => {
    for (const item of items)
      if (item.isIntersecting) {
        item.target.classList.add('visible')
        visible.unobserve(item.target)
      }
  })
  for (const title of all('.reveal')) {
    const label = title.textContent
    title.setAttribute('aria-label', label)
    title.replaceChildren(
      ...Array.from(label, (letter, i) => {
        if (letter === ' ') return ' '
        const span = document.createElement('span')
        span.setAttribute('aria-hidden', 'true')
        span.style.setProperty('--i', i)
        span.textContent = letter
        return span
      }),
    )
    visible.observe(title)
  }
  const lead = $('.lead')
  if (lead && !reduce.matches) {
    const words = lead.textContent.split(' ').map((word) => {
      const span = document.createElement('span')
      span.textContent = word + ' '
      return span
    })
    lead.replaceChildren(...words)
    function progress() {
      const pos = lead.getBoundingClientRect().top / innerHeight
      const read = (0.94 - pos) / 0.5
      words.forEach((word, i) => word.classList.toggle('dim', i / words.length > read))
    }
    addEventListener('scroll', progress, { passive: true })
    progress()
  }
  for (const group of all('#services,.questions')) {
    for (const item of all('details', group)) {
      item.addEventListener('toggle', () => {
        if (!item.open) return
        for (const other of all('details[open]', group)) if (other !== item) other.open = false
      })
    }
  }
  function contact() {
    const form = $('form'),
      picks = all('.pick'),
      result = $('.result')
    const inputs = all('input', form)
    function fit(input) {
      const style = getComputedStyle(input)
      const text = input.value || input.placeholder
      const ctx = document.createElement('canvas').getContext('2d')
      ctx.font = style.fontWeight + ' ' + style.fontSize + ' ' + style.fontFamily
      ctx.letterSpacing = style.letterSpacing
      input.style.width = Math.ceil(ctx.measureText(text).width + 4) + 'px'
    }
    inputs.forEach((input) => input.addEventListener('input', () => fit(input)))
    const resize = () => inputs.forEach(fit)
    document.fonts.ready.then(resize)
    window.addEventListener('resize', resize)
    function close(pick) {
      $('.options', pick).hidden = true
      $('button', pick).setAttribute('aria-expanded', 'false')
    }
    picks.forEach((pick) => {
      const options = $('.options', pick),
        select = $('button', pick),
        items = all('button', options)
      function choose(button) {
        $('span', select).textContent = button.textContent
        select.setAttribute('aria-label', button.textContent)
        close(pick)
      }
      const service = new URLSearchParams(location.search).get('service')
      if (options.id === 'service-menu' && ['0', '1', '2'].includes(service)) choose(items[+service])
      function show() {
        picks.forEach(close)
        options.hidden = false
        options.style.left = '0'
        const rect = options.getBoundingClientRect()
        if (rect.right > innerWidth - 14) options.style.left = innerWidth - rect.right - 14 + 'px'
        select.setAttribute('aria-expanded', 'true')
        items.find((o) => o.textContent === select.textContent)?.focus({ preventScroll: true })
      }
      select.addEventListener('click', () => (options.hidden ? show() : close(pick)))
      items.forEach((item) =>
        item.addEventListener('click', () => {
          choose(item)
          select.focus()
        }),
      )
      pick.addEventListener('keydown', (event) => {
        if (event.key === 'Escape') {
          close(pick)
          select.focus()
        }
        if (!['ArrowDown', 'ArrowUp'].includes(event.key)) return
        event.preventDefault()
        if (options.hidden) return show()
        const i = items.indexOf(document.activeElement)
        items[(i + (event.key === 'ArrowDown' ? 1 : -1) + items.length) % items.length].focus()
      })
      document.addEventListener('click', (e) => {
        if (!pick.contains(e.target)) close(pick)
      })
      pick.addEventListener('focusout', () =>
        setTimeout(() => {
          if (!pick.contains(document.activeElement)) close(pick)
        }, 0),
      )
    })
    function draft() {
      const fields = new FormData(form)
      const [kind, service] = picks.map((p) => $('button span', p).textContent)
      const name = fields.get('sender').trim(),
        email = fields.get('email').trim()
      const message =
        'Hi ' +
        document.querySelector('.brand').textContent.split(' ')[0] +
        ',\n\nI’m ' +
        name +
        '. I’d like to talk about ' +
        kind +
        ' involving ' +
        service +
        '. You can reach me at ' +
        email +
        '.\n\n' +
        fields.get('message').trim()
      return { subject: service + ' — ' + name, message: message.trim() }
    }
    form.addEventListener('submit', async event=>{
      event.preventDefault()
      const button=form.querySelector('[type=submit]')
      if(button.disabled)return
      button.disabled=true
      result.textContent='Sending…'
      try{
        const response=await fetch('/api/contact',{
          method:'POST',headers:{'Content-Type':'application/json'},
          body:JSON.stringify({email:form.elements.email.value,message:draft().message})
        })
        if(!response.ok || !(await response.json()).ok)throw Error()
        result.textContent='Thanks! Your message was accepted for delivery.'
      }catch{
        result.textContent='Delivery unavailable. Copy your message and email '+form.dataset.email+'.'
      }finally{button.disabled=false}
    })
    $('.copy').addEventListener('click', async () => {
      if (!form.reportValidity()) return
      const { message } = draft()
      try {
        await navigator.clipboard.writeText(message)
        result.textContent = 'Message copied. Email it to ' + form.dataset.email + '.'
      } catch {
        result.textContent = 'Copy the text below and email it to ' + form.dataset.email + '.'
        const box = document.createElement('textarea')
        box.value = message
        box.readOnly = true
        box.setAttribute('aria-label', 'Prepared message')
        result.append(box)
        box.select()
      }
    })
  }
  if ($('form')) contact()

  animateCoast(reduce)
})()
if(document.querySelector('.case-cover')){
 const shots=[...document.querySelectorAll('main :is(.case-cover,.decision,.screens) img')]
 const dialog=document.createElement('dialog')
 dialog.className='viewer'
 dialog.setAttribute('aria-label','Project gallery')
 dialog.innerHTML='<img alt=""><div><button>Previous</button><span aria-live="polite"></span><button>Next</button><button>Close</button></div>'
 document.body.append(dialog)
 let index=0
 function show(i){
   index=(i+shots.length)%shots.length
   dialog.firstChild.src=shots[index].src
   dialog.firstChild.alt=shots[index].alt
   dialog.querySelector('span').textContent=(index+1)+' / '+shots.length+' · '+shots[index].alt
 }
 const [back,next,close]=dialog.querySelectorAll('button')
 back.onclick=()=>show(index-1)
 next.onclick=()=>show(index+1)
 close.onclick=()=>dialog.close()
 dialog.onkeydown=e=>{
   if(e.key==='ArrowRight')next.click()
   if(e.key==='ArrowLeft')back.click()
 }
 shots.forEach((img,i)=>{
   img.tabIndex=0
   img.role='button'
   img.style.cursor='zoom-in'
   img.setAttribute('aria-label','Enlarge '+img.alt)
   img.onclick=()=>{show(i);dialog.showModal()}
   img.onkeydown=e=>{if(['Enter',' '].includes(e.key)){e.preventDefault();img.click()}}
 })
}
document.querySelector('#print')?.addEventListener('click',()=>window.print())

const modelViewer = document.querySelector('.model-viewer')
if (modelViewer) {
  function unavailable() {
    modelViewer.querySelector('.bottle')?.remove()
    modelViewer.querySelector('[role=status]').textContent =
      'The 3D view is unavailable. You can still browse the project images below.'
  }
  modelViewer.addEventListener('modelerror', unavailable)
  modelViewer.addEventListener('toggle', function loadViewer() {
    if (!modelViewer.open) return
    modelViewer.removeEventListener('toggle', loadViewer)
    const script = document.createElement('script')
    script.src = modelViewer.dataset.script
    script.onerror = unavailable
    document.head.append(script)
  })
}
