import { create } from 'zustand';

interface DeleteModalState {
  isDeleteOpen: boolean;
  id: string | null;
  onDelete: (id: string) => void;
  onClose:() => void;
}

const createModalDeleteStore = create<DeleteModalState>((set) => ({
  isDeleteOpen: false,
  id: null,
  onDelete: (id) => set({ id, isDeleteOpen: true }),
  onClose: () => set({ isDeleteOpen: false, id: null }),
}));


export default createModalDeleteStore;