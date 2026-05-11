let dark = false

window.onload = () => {
  // Load schema (change first in files person.json and website.json)
  // loadSchema('/schema/website.json')
  // loadSchema('/schema/person.json')

  // Run inview animation in loop
  animateObserver('animate__jello', '.about-photo')
  animateObserver('animate__fadeIn', '.about-text')
  animateObserver('animate__fadeInUp', '.faq-list')
  animateObserver('animate__flipInX', '.social-list')
  // Run inview animation only once
  // animateObserver('animate__fadeInUp', '.faq-list', false)
  // animateObserver('animate__flipInX', '.social-list', false)
}

function changeMode() {
  const el = document.querySelector('#body')
  dark = !dark
  dark ? el.classList.add('dark') : el.classList.remove('dark')
}

function animateObserver(amination_name = 'animate__fadeIn', trigger = '.services_list', loop = true, name = '.animate__inview') {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      // Check elements with class name
      const el = entry.target.querySelectorAll(name)
      el.forEach((i) => {
        if (entry.isIntersecting) {
          i.classList.add(amination_name)
          if (!loop) {
            // Run animation only once
            i.classList.remove('animate__inview')
          }
          return // if we added the class, exit the function
        } else {
          // We're not intersecting, so remove the class!
          i.classList.remove(amination_name)
        }
      })
    })
  })

  observer.observe(document.querySelector(trigger))
}

function loadSchema(file = '/schema/person.json') {
  fetch(file)
    .then((response) => response.text())
    .then((txt) => {
      const script = document.createElement('script')
      script.setAttribute('type', 'application/ld+json')
      script.textContent = txt
      document.head.appendChild(script)
    })
    .catch((e) => console.log(e))
}
