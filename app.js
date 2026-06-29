// Animación de escritura en el título
const texto = "Hola, soy Sebastian Urrego"
const titulo = document.querySelector('#inicio h1')
let i = 0

titulo.innerHTML = ""

function escribir() {
  if (i < texto.length) {
    titulo.innerHTML += texto[i]
    i++
    setTimeout(escribir, 80)
  } else {
    titulo.innerHTML = "Hola, soy <span>Sebastian Urrego</span>"
  }
}

escribir()


// Navegación suave
document.querySelectorAll('a[href^="#"]').forEach(function(enlace) {
  enlace.addEventListener('click', function(e) {
    e.preventDefault()
    const destino = document.querySelector(this.getAttribute('href'))
    if (destino) {
      destino.scrollIntoView({ behavior: 'smooth' })
    }
  })
})


// Resaltar link activo en navbar al hacer scroll
const secciones = document.querySelectorAll('section')
const links = document.querySelectorAll('.nav-links a')

window.addEventListener('scroll', function() {
  let actual = ""

  secciones.forEach(function(seccion) {
    const top = seccion.offsetTop - 200
    if (window.scrollY >= top) {
      actual = seccion.getAttribute('id')
    }
  })

  links.forEach(function(link) {
    link.classList.remove('activo')
    if (link.getAttribute('href') === '#' + actual) {
      link.classList.add('activo')
    }
  })
})


// Navbar se oscurece más al hacer scroll
window.addEventListener('scroll', function() {
  const navbar = document.getElementById('navbar')
  if (window.scrollY > 50) {
    navbar.style.borderBottom = '1px solid #00ff87'
  } else {
    navbar.style.borderBottom = '1px solid #1a1a1a'
  }
})

// Formulario de contacto
function enviarMensaje() {
  const nombre = document.getElementById('nombre').value
  const email = document.getElementById('email').value
  const mensaje = document.getElementById('mensaje').value
  const respuesta = document.getElementById('form-respuesta')

  if (!nombre || !email || !mensaje) {
    respuesta.style.color = '#ff4444'
    respuesta.textContent = '⚠️ Por favor completa todos los campos.'
    return
  }

  respuesta.style.color = '#00ff87'
  respuesta.textContent = '✅ ¡Mensaje enviado! Te responderé pronto.'

  document.getElementById('nombre').value = ''
  document.getElementById('email').value = ''
  document.getElementById('mensaje').value = ''
}