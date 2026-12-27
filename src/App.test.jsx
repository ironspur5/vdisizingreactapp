import { expect, it } from 'vitest';
import React from 'react';
import ReactDOM from 'react-dom';
import App from './App';

it('renders without crashing', () => {
  const div = document.createElement('div');
  document.body.appendChild(div);
  ReactDOM.render(<App />, div);
  expect(div.textContent).toContain('VDI');
  expect(div.querySelector('img').getAttribute('src')).toBeTruthy();
  ReactDOM.unmountComponentAtNode(div);
  div.remove();
});

it('calculates requirements for two power users', () => {
  const div = document.createElement('div');
  document.body.appendChild(div);
  ReactDOM.render(<App />, div);
  const input = div.querySelector('[name="numPowerUsers"]');
  const setValue = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value').set;
  setValue.call(input, '2');
  input.dispatchEvent(new Event('input', { bubbles: true }));
  div.querySelector('button:not(.circular)').click();
  expect(div.querySelector('[data-label="oCPUs"]').textContent).toBe('4');
  expect(div.querySelector('[data-label="RAM"]').textContent).toBe('16');
  expect(div.querySelector('[data-label="Disk"]').textContent).toBe('300');
  ReactDOM.unmountComponentAtNode(div);
  div.remove();
});
