/** Scrolls a lesson to one of its headings and lights it up for a moment. Without one, to the top. */
export function scrollToSection(scroller: HTMLElement, section?: string | null) {
  const el = section ? scroller.querySelector<HTMLElement>(`#${CSS.escape(section)}`) : null;
  if (!el) return scroller.scrollTo({ top: 0 });
  const top = el.getBoundingClientRect().top - scroller.getBoundingClientRect().top;
  scroller.scrollTo({ top: scroller.scrollTop + top - 18 });
  el.classList.remove('found');
  void el.offsetWidth;
  el.classList.add('found');
}
