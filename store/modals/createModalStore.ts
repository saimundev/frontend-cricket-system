import { create } from 'zustand';

interface ModalState<T = unknown> {
  isOpen: boolean;
  mode: 'add' | 'edit';
  data: T | null;

  openAdd: () => void;
  openEdit: (data: T) => void;
  closeModal: () => void;
}

export const createModalStore = <T = unknown>() =>
  create<ModalState<T>>((set) => ({
    isOpen: false,
    mode: 'add',
    data: null,
    openAdd: () => set({ isOpen: true, mode: 'add', data: null }),
    openEdit: (data) => set({ isOpen: true, mode: 'edit', data }),
    closeModal: () => set({ isOpen: false }),
  }));
