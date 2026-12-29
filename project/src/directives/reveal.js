// v-reveal: laat een element zacht verschijnen zodra het in beeld scrolt.
// Optionele waarde = vertraging in ms (handig om kaarten na elkaar te laten verschijnen).
const observer =
  typeof IntersectionObserver === 'undefined'
    ? null
    : new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (entry.isIntersecting) {
              entry.target.classList.add('is-revealed')
              observer.unobserve(entry.target)
            }
          }
        },
        { threshold: 0.15 },
      )

export default {
  mounted(element, binding) {
    element.classList.add('reveal')
    element.style.setProperty('--reveal-delay', `${binding.value ?? 0}ms`)
    if (observer) {
      observer.observe(element)
    } else {
      element.classList.add('is-revealed')
    }
  },
  unmounted(element) {
    observer?.unobserve(element)
  },
}
