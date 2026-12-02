import { Window } from 'happy-dom';

const window = new Window();
global.window = window as any;
global.document = window.document;
global.HTMLElement = window.HTMLElement;
global.customElements = window.customElements;
