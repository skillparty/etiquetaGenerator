import { describe, it, expect, beforeEach } from 'vitest';
import { renderHook, act } from '@testing-library/react';
import { LabelProvider, useLabelContext } from '../context/LabelContext';
import type { ReactNode } from 'react';

const wrapper = ({ children }: { children: ReactNode }) => (
  <LabelProvider>{children}</LabelProvider>
);

describe('LabelContext', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it('provides default data', () => {
    const { result } = renderHook(() => useLabelContext(), { wrapper });

    expect(result.current.data.productName).toBe('Producto Ejemplo');
    expect(result.current.data.price).toBe('9.99');
    expect(result.current.data.weight).toBe('250');
    expect(result.current.data.currency).toBe('$');
  });

  it('updates field correctly', () => {
    const { result } = renderHook(() => useLabelContext(), { wrapper });

    act(() => {
      result.current.updateField('productName', 'Nuevo Producto');
    });

    expect(result.current.data.productName).toBe('Nuevo Producto');
  });

  it('updates theme correctly', () => {
    const { result } = renderHook(() => useLabelContext(), { wrapper });

    act(() => {
      result.current.updateField('theme', 'eco');
    });

    expect(result.current.data.theme).toBe('eco');
  });

  it('resets data correctly', () => {
    const { result } = renderHook(() => useLabelContext(), { wrapper });

    act(() => {
      result.current.updateField('productName', 'Producto Modificado');
    });

    expect(result.current.data.productName).toBe('Producto Modificado');

    act(() => {
      result.current.resetData();
    });

    expect(result.current.data.productName).toBe('Producto Ejemplo');
  });

  it('persists data to localStorage', () => {
    const { result } = renderHook(() => useLabelContext(), { wrapper });

    act(() => {
      result.current.updateField('price', '19.99');
    });

    const stored = localStorage.getItem('etiquetaGeneratorData');
    expect(stored).toBeTruthy();

    const parsed = JSON.parse(stored!);
    expect(parsed.price).toBe('19.99');
  });

  it('throws error when used outside provider', () => {
    expect(() => {
      renderHook(() => useLabelContext());
    }).toThrow('useLabelContext must be used within a LabelProvider');
  });
});
