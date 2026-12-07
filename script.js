// 流星雨背景特效
function createMeteorLayer() {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
  if (document.getElementById('meteor-shower')) return

  const layer = document.createElement('div')
  layer.id = 'meteor-shower'
  layer.setAttribute('aria-hidden', 'true')

  const count = 14
  for (let i = 0; i < count; i++) {
    const meteor = document.createElement('span')
    meteor.className = 'meteor'
    meteor.style.left = Math.random() * 120 - 10 + 'vw'
    meteor.style.top = Math.random() * 50 - 15 + 'vh'
    meteor.style.animationDelay = (Math.random() * 9).toFixed(2) + 's'
    meteor.style.animationDuration = (4 + Math.random() * 4).toFixed(2) + 's'
    meteor.style.setProperty('--meteor-length', Math.round(90 + Math.random() * 130) + 'px')
    layer.appendChild(meteor)
  }

  document.body.appendChild(layer)
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', createMeteorLayer)
} else {
  createMeteorLayer()
}

window.addEventListener('mintlify:navigate', createMeteorLayer)