import { Directive } from 'vue';

const focusOnError: Directive = {
  mounted(el: HTMLElement) {
    // no-op here; action called when directive bound
  },
  updated(el: HTMLElement) {
    // focus the first element with aria-invalid="true"
    const invalid = el.querySelector('[aria-invalid="true"]') as HTMLElement | null;
    if (invalid) {
      invalid.focus();
    }
  }
};

export default focusOnError;
