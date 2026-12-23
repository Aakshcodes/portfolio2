;(() => {
  const $ = (s) => document.querySelector(s)
  const all = (s) => [...document.querySelectorAll(s)]
  const clamp = (x, lo, hi) => Math.min(hi, Math.max(lo, x))
  const mix = (a, b, f) => a + (b - a) * f
  const reduced = matchMedia('(prefers-reduced-motion: reduce)')
  const tip = $('.pointer-tip')
  const arrow = $('.paging [data-step="1"]').innerHTML
  const mod = (v, n) => ((v % n) + n) % n
  const followX = gsap.quickTo(tip, 'x', { duration: 0.19, ease: 'power3.out' })
  const followY = gsap.quickTo(tip, 'y', { duration: 0.19, ease: 'power3.out' })
  let tipWidth = 0
  function hint(label, event, side = 0) {
    if (!label || event?.pointerType === 'touch') {
      tip.className = 'pointer-tip'
      return
    }
    const key = label + side
    const entering = !tip.classList.contains('on')
    if (key !== tip.dataset.key || entering) {
      tip.dataset.key = key
      if (side) tip.innerHTML = arrow
      else tip.textContent = label
      tip.className = 'pointer-tip on' + (side ? ' orb' : '') + (side < 0 ? ' previous' : '')
      tipWidth = tip.offsetWidth
    }
    const x = clamp(event.clientX + (side ? -30 : 14), 4, innerWidth - tipWidth - 4)
    const y = clamp(event.clientY + (side ? -30 : 14), 4, innerHeight - (side ? 64 : 32))
    if (entering || reduced.matches) {
      followX.tween.pause()
      followY.tween.pause()
      gsap.set(tip, { x, y })
    } else {
      followX(x)
      followY(y)
    }
  }
  addEventListener('scroll', () => hint(), { passive: true })
  addEventListener('blur', () => hint())
  // A grid of vertices maps each image onto a curved sheet. The same point
  // function is used for drawing and for testing the pointer against the edges.
  function renderer(canvas, images) {
    const attributes = { alpha: true, antialias: true, depth: false, premultipliedAlpha: true }
    const gl =
      location.protocol === 'file:'
        ? null
        : canvas.getContext('webgl2', attributes) || canvas.getContext('webgl', attributes)
    const ctx = gl ? null : canvas.getContext('2d')
    let width = 0,
      height = 0,
      dpr = 1
    const nx = gl ? 32 : 14,
      ny = gl ? 20 : 8,
      vertices = new Float32Array((nx + 1) * (ny + 1) * 5)
    const ids = []
    for (let j = 0; j < ny; j++)
      for (let i = 0; i < nx; i++) {
        const a = (nx + 1) * j + i,
          b = a + nx + 1
        ids.push(a, b, a + 1, a + 1, b, b + 1)
      }
    let textures, viewport, radius
    if (gl) {
      const program = gl.createProgram()
      function shader(type, source) {
        const sh = gl.createShader(type)
        gl.shaderSource(sh, source)
        gl.compileShader(sh)
        if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) throw Error(gl.getShaderInfoLog(sh))
        gl.attachShader(program, sh)
      }
      shader(
        gl.VERTEX_SHADER,
        `
        attribute vec2 position;
        attribute vec2 texcoord;
        attribute float light;
        uniform vec2 viewport;
        varying vec2 uv;
        varying float shade;
        void main(){
          gl_Position=vec4(position/viewport*vec2(2.,-2.)+vec2(-1.,1.),0.,1.);
          uv=texcoord; shade=light;
        }`,
      )
      shader(
        gl.FRAGMENT_SHADER,
        `
        precision mediump float;
        varying vec2 uv;
        varying float shade;
        uniform sampler2D photo;
        uniform vec3 corner;
        void main(){
          vec2 edge=min(uv,1.-uv)*corner.xy;
          float d=length(max(vec2(0.),corner.z-edge));
          if(corner.z>0. && d>corner.z)discard;
          gl_FragColor=vec4(texture2D(photo,uv).rgb*shade,1.);
        }`,
      )
      gl.linkProgram(program)
      if (!gl.getProgramParameter(program, gl.LINK_STATUS)) throw Error(gl.getProgramInfoLog(program))
      gl.useProgram(program)
      viewport = gl.getUniformLocation(program, 'viewport')
      radius = gl.getUniformLocation(program, 'corner')
      gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer())
      for (const [name, size, offset] of [
        ['position', 2, 0],
        ['texcoord', 2, 8],
        ['light', 1, 16],
      ]) {
        const attr = gl.getAttribLocation(program, name)
        gl.enableVertexAttribArray(attr)
        gl.vertexAttribPointer(attr, size, gl.FLOAT, false, 20, offset)
      }
      gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, gl.createBuffer())
      gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, new Uint16Array(ids), gl.STATIC_DRAW)
      textures = images.map((img) => {
        const texture = gl.createTexture()
        gl.bindTexture(gl.TEXTURE_2D, texture)
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE)
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE)
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR)
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR)
        gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img)
        if (typeof WebGL2RenderingContext !== 'undefined' && gl instanceof WebGL2RenderingContext) {
          gl.generateMipmap(gl.TEXTURE_2D)
          gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR)
        }
        return texture
      })
      canvas.addEventListener('webglcontextlost', (e) => {
        e.preventDefault()
        canvas.parentElement.classList.remove('ready')
      })
      canvas.addEventListener('webglcontextrestored', () => location.reload())
    }
    function begin(w, h) {
      const ratio = Math.min(devicePixelRatio || 1, 2, 4096 / w, 4096 / h)
      if (width !== w || height !== h || dpr !== ratio) {
        width = w
        height = h
        dpr = ratio
        canvas.width = Math.round(w * dpr)
        canvas.height = Math.round(h * dpr)
        if (gl) {
          gl.viewport(0, 0, canvas.width, canvas.height)
          gl.uniform2f(viewport, w, h)
        }
      }
      if (gl) gl.clear(gl.COLOR_BUFFER_BIT)
      else {
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
        ctx.clearRect(0, 0, w, h)
      }
    }
    // Local files and browsers without WebGL use clipped affine patches.
    function patch(img, i, j, k) {
      const a = i * 5,
        b = j * 5,
        c = k * 5,
        x = vertices[a],
        y = vertices[a + 1]
      const xx = vertices[b],
        yy = vertices[b + 1],
        xxx = vertices[c],
        yyy = vertices[c + 1]
      const u = vertices[a + 2] * img.naturalWidth,
        v = vertices[a + 3] * img.naturalHeight
      const du = vertices[b + 2] * img.naturalWidth - u,
        dv = vertices[b + 3] * img.naturalHeight - v
      const eu = vertices[c + 2] * img.naturalWidth - u,
        ev = vertices[c + 3] * img.naturalHeight - v
      const det = du * ev - eu * dv
      const A = ((xx - x) * ev - (xxx - x) * dv) / det,
        B = ((yy - y) * ev - (yyy - y) * dv) / det
      const C = ((xxx - x) * du - (xx - x) * eu) / det,
        D = ((yyy - y) * du - (yy - y) * eu) / det
      ctx.save()
      ctx.beginPath()
      const mx = (x + xx + xxx) / 3,
        my = (y + yy + yyy) / 3
      for (const [px, py] of [
        [x, y],
        [xx, yy],
        [xxx, yyy],
      ]) {
        const pad = 1 + 1.1 / Math.max(1, Math.hypot(px - mx, py - my))
        ctx.lineTo(mx + (px - mx) * pad, my + (py - my) * pad)
      }
      ctx.closePath()
      ctx.clip()
      ctx.transform(A, B, C, D, x - A * u - C * v, y - B * u - D * v)
      ctx.drawImage(img, 0, 0)
      ctx.restore()
    }
    function sheet(index, point, round = 0, w = 0, h = 0) {
      let a = 0
      for (let y = 0; y <= ny; y++)
        for (let x = 0; x <= nx; x++) {
          const u = x / nx,
            v = y / ny,
            [px, py, shade = 1] = point(u, v)
          vertices[a++] = px
          vertices[a++] = py
          vertices[a++] = u
          vertices[a++] = v
          vertices[a++] = shade
        }
      if (gl) {
        gl.bindTexture(gl.TEXTURE_2D, textures[index])
        gl.uniform3f(radius, w, h, round)
        gl.bufferData(gl.ARRAY_BUFFER, vertices, gl.DYNAMIC_DRAW)
        gl.drawElements(gl.TRIANGLES, ids.length, gl.UNSIGNED_SHORT, 0)
      } else {
        for (let i = 0; i < ids.length; i += 3) patch(images[index], ids[i], ids[i + 1], ids[i + 2])
      }
    }
    return { begin, sheet, fast: !!gl }
  }

  function gallery() {
    const carousel = $('#carousel'),
      list = $('#list'),
      stage = $('.stage')
    const canvas = $('.arc'),
      images = all('.ribbon img'),
      cover = $('.current-cover')
    const count = images.length,
      pages = $('.paging'),
      heading = $('.stage h3')
    let index = 0,
      model = { position: 0, tilt: 0 },
      surface,
      raf,
      drag,
      w,
      h,
      cw,
      ch,
      gap
    let moved = false
    function stopPreview(){
      cover.querySelector('video')?.pause()
      cover.replaceChildren()
    }
    cover.addEventListener('pointerenter', e=>{
      const src=images[wrap(index)].dataset.film
      if(!src || reduced.matches || e.pointerType==='touch' || navigator.connection?.saveData)return
      const film=document.createElement('video')
      film.muted=film.loop=film.playsInline=true
      film.classList.toggle("portrait",images[wrap(index)].dataset.orientation==="portrait")
      film.src=src
      cover.replaceChildren(film)
      film.play().catch(()=>film.remove())
    })
    cover.addEventListener('pointerleave',stopPreview)
    cover.addEventListener('pointerdown',stopPreview)
    reduced.addEventListener('change',stopPreview)
    function fit() {
      const title = $('.current-title')
      title.style.fontSize = ''
      const limit = stage.offsetWidth * (stage.offsetWidth <= 740 ? 0.88 : 0.49)
      if (title.offsetWidth > limit && limit > 0) title.style.fontSize = limit / title.offsetWidth + 'em'
    }
    function resize() {
      if (carousel.hidden) return
      fit()
      w = canvas.clientWidth
      h = canvas.clientHeight
      const rect = cover.getBoundingClientRect()
      cw = rect.width
      ch = rect.height
      gap = (stage.offsetWidth <= 740 ? 0.06 : 0.033) * stage.offsetWidth
      draw()
    }
    function draw() {
      if (!surface || !w || carousel.hidden) return
      surface.begin(w, h)
      const { position, tilt } = model
      const r = Math.round(position)
      for (let j = r - 2; j <= r + 2; j++) {
        const offset = j - position
        const center = w / 2 + offset * (cw + gap)
        if (center + cw / 2 < 0 || center - cw / 2 > w) continue
        const dist = Math.min(Math.abs(offset), 1)
        const lift = h - ch - 14
        surface.sheet(
          mod(j, count),
          (u, v) => {
            const side = offset < 0 ? 1 - u : u
            const curve = Math.pow(Math.max(0, side), 1.42)
            const rise = lift * dist * curve * 1.77
            const shift = tilt * (1 - dist) * Math.sin(u * Math.PI) * (1 - v) * ch * 0.04
            const x = center + (u - 0.5) * cw
            const y = h - 2 - (1 - v) * (ch + rise) - shift
            return [x, y, 1]
          },
          Math.min(8, cw * 0.03),
          cw,
          ch,
        )
      }
      stage.classList.add('ready')
    }

    // Keep the track unbounded and wrap only the texture and metadata indices.
    const wrap = gsap.utils.wrap(0, count),
      snap = gsap.utils.snap(1)
    const rotation = $('.rotation'),
      caption = $('.caption')
    const tiltTo = gsap.quickTo(model, 'tilt', { duration: 0.42, ease: 'power2.out', onUpdate: draw })
    let visible = false,
      paused = reduced.matches,
      hovering = false,
      navigating = false
    let wheelTimer,
      wheelActive = false,
      wheelTravel = 0
    const timer = gsap.fromTo(
      '.counter b',
      { scaleX: 0 },
      { scaleX: 1, duration: 4.6, ease: 'none', paused: true, onComplete: () => go(index + 1, true) },
    )
    function autoplay() {
      const blocked =
        paused ||
        !visible ||
        document.hidden ||
        carousel.hidden ||
        hovering ||
        navigating ||
        drag ||
        wheelActive
      timer.paused(!!blocked)
      rotation.classList.toggle('still', paused)
      rotation.setAttribute('aria-label', paused ? 'Play carousel' : 'Pause carousel')
      caption.setAttribute('aria-live', blocked ? 'polite' : 'off')
    }
    function schedule() {
      if (raf) return
      raf = requestAnimationFrame(() => {
        raf = 0
        draw()
      })
    }
    function go(next, automatic = false) {
      stopPreview()
      const prev = index
      index = next
      const active = wrap(index),
        item = images[active].dataset
      timer.pause(0)
      if (prev !== index) {
        images.forEach((img, i) => img.style.setProperty('--offset', wrap(i - active + 2) - 2))
        const link = $('.current-title')
        link.textContent = item.name
        link.href = cover.href = location.protocol.startsWith('http')
          ? item.href.replace('index.html', '')
          : item.href
        cover.setAttribute('aria-label', 'View ' + item.name)
        fit()
        $('.counter span').textContent = String(active + 1).padStart(2, '0')
        $('.caption p').textContent = item.desc
        $('.active-name').textContent = item.name
        $('.kind').textContent = item.type
        $('.work-credit span').textContent = item.year
        $('.work-credit small').textContent = item.role
        if (!reduced.matches) {
          gsap.fromTo(
            [heading, caption],
            { autoAlpha: 0, y: 12 },
            { autoAlpha: 1, y: 0, duration: 0.5, ease: 'power3.out', overwrite: true, stagger: 0.05 },
          )
        }
      }
      gsap.killTweensOf(model, 'position')
      if (reduced.matches) {
        model.position = index
        draw()
      } else
        gsap.to(model, {
          position: index,
          duration: automatic ? 1.05 : 0.72,
          ease: automatic ? 'power2.inOut' : 'power3.out',
          onUpdate: draw,
        })
      autoplay()
    }
    rotation.addEventListener('click', () => {
      paused = !paused
      navigating = false
      autoplay()
    })
    reduced.addEventListener('change', () => {
      paused = reduced.matches
      go(index)
    })
    new IntersectionObserver(
      ([entry]) => {
        visible = entry.intersectionRatio >= 0.35
        autoplay()
      },
      { threshold: [0, 0.35] },
    ).observe(stage)
    document.addEventListener('visibilitychange', autoplay)
    for (const element of [carousel, pages]) {
      element.addEventListener('focusin', (e) => {
        navigating = e.target.matches(':focus-visible')
        autoplay()
      })
      element.addEventListener('focusout', () => {
        navigating = false
        autoplay()
      })
    }
    autoplay()
    all('[data-view]').forEach((button) =>
      button.addEventListener('click', () => {
        hint()
        const isList = button.dataset.view === 'list'
        all('[data-view]').forEach((el) => el.setAttribute('aria-pressed', String(el === button)))
        carousel.hidden = pages.hidden = isList
        list.hidden = !isList
        hovering = false
        if (!isList) resize()
        autoplay()
      }),
    )
    all('[data-step]').forEach((button) =>
      button.addEventListener('click', (e) => {
        if (moved && e.detail > 0) return
        go(index + Number(button.dataset.step))
      }),
    )
    document.addEventListener('keydown', (e) => {
      if (
        !['ArrowLeft', 'ArrowRight'].includes(e.key) ||
        carousel.hidden ||
        drag ||
        !visible ||
        !$('#mobile-nav').hidden
      )
        return
      e.preventDefault()
      go(index + (e.key === 'ArrowLeft' ? -1 : 1))
    })
    // Accumulate trackpad deltas into a single advance per gesture.
    stage.addEventListener(
      'wheel',
      (e) => {
        if (drag || e.ctrlKey || Math.abs(e.deltaX) <= Math.abs(e.deltaY)) return
        e.preventDefault()
        clearTimeout(wheelTimer)
        if (!wheelActive) {
          wheelTravel += e.deltaX * (e.deltaMode === 1 ? 16 : 1)
          if (Math.abs(wheelTravel) > 30) {
            wheelActive = true
            go(index + Math.sign(wheelTravel))
          }
        }
        wheelTimer = setTimeout(() => {
          wheelTravel = 0
          wheelActive = false
          autoplay()
        }, 165)
      },
      { passive: false },
    )
    stage.addEventListener('pointerdown', (e) => {
      if (!e.isPrimary || e.button !== 0) return
      moved = false
      drag = {
        id: e.pointerId,
        x: e.clientX,
        last: e.clientX,
        at: e.timeStamp,
        speed: 0,
        start: model.position,
      }
      autoplay()
    })
    stage.addEventListener('dragstart', (e) => e.preventDefault())
    stage.addEventListener('pointermove', (e) => {
      if (drag && e.pointerId === drag.id) {
        const dx = e.clientX - drag.x
        if (Math.abs(dx) > 5 && !moved) {
          moved = true
          gsap.killTweensOf(model, 'position')
          stage.setPointerCapture(e.pointerId)
          drag.start = model.position
          tiltTo(0)
          hint()
        }
        if (moved) {
          const dt = Math.max(5, e.timeStamp - drag.at)
          drag.speed = mix(drag.speed, (drag.last - e.clientX) / dt, 0.55)
          drag.last = e.clientX
          drag.at = e.timeStamp
          model.position = drag.start - dx / (cw + gap)
          schedule()
          return
        }
      }
      if (!hovering && e.pointerType === 'mouse') {
        hovering = true
        autoplay()
      }
      const side = e.target.closest('.side')
      if (side) hint('Next', e, +side.dataset.step)
      else if (e.target.closest('a')) hint('View project', e)
      else hint()
      if (!reduced.matches) tiltTo(e.target === cover ? 0.65 : 0)
    })
    function finish(e) {
      if (!drag || drag.id !== e.pointerId) return
      const d = drag
      drag = null
      if (moved) {
        const impulse = e.timeStamp - d.at < 100 ? clamp((d.speed * 240) / (cw + gap), -1.8, 1.8) : 0
        let target = snap(model.position + impulse)
        if (target === index && Math.abs(e.clientX - d.x) > cw * 0.16)
          target = index + Math.sign(d.x - e.clientX)
        go(e.type === 'pointercancel' ? index : target)
        setTimeout(() => (moved = false), 0)
      } else autoplay()
    }
    window.addEventListener('pointerup', finish)
    window.addEventListener('pointercancel', finish)
    stage.addEventListener('pointerleave', () => {
      hint()
      hovering = false
      autoplay()
      tiltTo(0)
    })
    stage.addEventListener(
      'click',
      (e) => {
        if (moved) e.preventDefault()
      },
      true,
    )
    new ResizeObserver(resize).observe(stage)
    document.fonts.ready.then(resize)
    Promise.all(images.map((img) => img.decode()))
      .then(() => {
        surface = renderer(canvas, images)
        resize()
      })
      .catch(() => resize())
    for (const row of all('.project-row')) {
      const imgs = [...row.querySelectorAll('img')]
      let interval,
        active = 0
      row.addEventListener('pointerenter', (e) => {
        if (reduced.matches || e.pointerType === 'touch') return
        interval = setInterval(() => {
          active = (active + 1) % imgs.length
          imgs.forEach((img, i) => img.classList.toggle('shown', i === active))
        }, 1250)
      })
      row.addEventListener('pointermove', (e) => {
        const rect = row.getBoundingClientRect()
        row.style.setProperty('--tilt', ((e.clientX - rect.left) / rect.width - 0.5) * -20 + 'deg')
        hint('View project', e)
      })
      row.addEventListener('pointerleave', () => {
        active = 0
        clearInterval(interval)
        row.style.setProperty('--tilt', '0deg')
        imgs.forEach((img) => img.classList.remove('shown'))
        hint()
      })
    }
    // A small, non-interactive preview follows service rows on pointer devices.
    if (matchMedia('(hover: hover) and (pointer: fine)').matches && !reduced.matches) {
      const preview = document.createElement('img')
      preview.className = 'service-preview'
      preview.alt = ''
      document.body.append(preview)
      const easePreview = (key) => gsap.quickTo(preview, key, { duration: 0.32, ease: 'power3.out' })
      const followLeft = easePreview('x'),
        followTop = easePreview('y'),
        bank = easePreview('rotation')
      let pw, ph
      new ResizeObserver(([entry]) => {
        pw = entry.contentRect.width
        ph = entry.contentRect.height
      }).observe(preview)
      function hide() {
        preview.classList.remove('show')
      }
      for (const head of all('#services summary')) {
        const parent = head.parentElement
        head.addEventListener('pointerenter', () => {
          preview.src = parent.querySelector('img').src
        })
        head.addEventListener('pointermove', (e) => {
          if (parent.open || innerWidth < 900 || reduced.matches || !pw) return hide()
          const x = clamp(e.clientX + 28, 20, innerWidth - pw - 24)
          const y = clamp(e.clientY - ph * 0.48, 84, innerHeight - ph - 20)
          if (!preview.classList.contains('show')) {
            followLeft.tween.pause()
            followTop.tween.pause()
            gsap.set(preview, { x, y })
          }
          followLeft(x)
          followTop(y)
          bank(clamp(e.movementX * 0.25, -7, 7))
          preview.classList.add('show')
        })
        head.addEventListener('pointerleave', hide)
        head.addEventListener('click', hide)
      }
      addEventListener('scroll', hide, { passive: true })
    }
    for (const card of all('.lab-card')) {
      card.addEventListener('pointermove', (e) => hint('View project', e))
      card.addEventListener('pointerleave', () => hint())
    }
  }
  gallery()
})()
;(()=>{
 const reduced=matchMedia('(prefers-reduced-motion: reduce)')
 let scroll
 const tick=t=>scroll.raf(t*1000)
 function sync(){
   gsap.ticker.remove(tick)
   scroll?.destroy()
   if(reduced.matches)return
   scroll=new Lenis({lerp:.13,anchors:true,prevent:el=>el.closest?.('#carousel,dialog')})
   gsap.ticker.add(tick)
   gsap.from('.hero h1,.clock',{y:18,opacity:0,duration:.75,stagger:.12})
 }
 reduced.addEventListener('change',sync)
 sync()
})()
