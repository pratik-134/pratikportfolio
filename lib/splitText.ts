/**
 * DOM Text Splitting Utilities for GSAP masked reveals and scrubs
 * Generates semantic, accessible DOM structure with aria-label preservation.
 */

export interface SplitResult {
  elements: HTMLElement[];
  revert: () => void;
}

/**
 * Splits text into masked lines (outer wrapper with overflow:hidden, inner span for animation)
 */
export function splitLines(element: HTMLElement): SplitResult {
  const originalHtml = element.innerHTML;
  const originalAriaLabel = element.getAttribute('aria-label') || element.innerText;
  element.setAttribute('aria-label', originalAriaLabel);

  const rawLines = element.innerText.split('\n').filter((l) => l.trim().length > 0);
  element.innerHTML = '';

  const innerSpans: HTMLElement[] = [];

  rawLines.forEach((lineText) => {
    const maskWrapper = document.createElement('span');
    maskWrapper.className = 'split-mask-wrapper';
    maskWrapper.style.display = 'block';
    maskWrapper.style.overflow = 'hidden';
    maskWrapper.style.lineHeight = 'inherit';

    const innerSpan = document.createElement('span');
    innerSpan.className = 'split-line-inner';
    innerSpan.style.display = 'inline-block';
    innerSpan.style.willChange = 'transform';
    innerSpan.innerText = lineText;

    maskWrapper.appendChild(innerSpan);
    element.appendChild(maskWrapper);
    innerSpans.push(innerSpan);
  });

  return {
    elements: innerSpans,
    revert: () => {
      element.innerHTML = originalHtml;
    },
  };
}

/**
 * Splits paragraph text into word spans for scroll scrub opacity animations
 */
export function splitWords(element: HTMLElement): SplitResult {
  const originalHtml = element.innerHTML;
  const originalAriaLabel = element.getAttribute('aria-label') || element.innerText;
  element.setAttribute('aria-label', originalAriaLabel);

  const words = element.innerText.trim().split(/\s+/);
  element.innerHTML = '';

  const wordSpans: HTMLElement[] = [];

  words.forEach((word, index) => {
    const wordSpan = document.createElement('span');
    wordSpan.className = 'split-word';
    wordSpan.style.display = 'inline-block';
    wordSpan.style.willChange = 'opacity';
    wordSpan.innerText = word;

    element.appendChild(wordSpan);
    wordSpans.push(wordSpan);

    if (index < words.length - 1) {
      element.appendChild(document.createTextNode(' '));
    }
  });

  return {
    elements: wordSpans,
    revert: () => {
      element.innerHTML = originalHtml;
    },
  };
}
