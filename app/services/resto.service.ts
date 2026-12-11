import { useApi } from '~/composables/useApi'
import type {
  Menu,
  Meja,
  Pesanan,
  ResponAi,
  UpesellResponse,
} from '~/types/resto'

export const useRestoService = () => {
  const { apiFetch } = useApi()

  return {
    getMenu: () => apiFetch<{ data: Menu[] }>('/menu'),
    getMeja: () => apiFetch<{ data: Meja[] }>('/meja'),
    buatPesanan: (payload: {
      meja_id: number
      nama_pelanggan: string
      items: { menu_id: number; jumlah: number }[]
    }) =>
      apiFetch<{ data: Pesanan }>('/pesanan', {
        method: 'POST',
        body: payload,
      }),
    trackPesanan: (kode: string) =>
      apiFetch<{ data: Pesanan }>(`/pesanan/track/${kode}`),

    rekomendasiAI: (preferensi: string) =>
      apiFetch<{ data: ResponAi }>('/ai/rekomendasi', {
        method: 'POST',
        body: { preferensi },
      }),
    upsellAI: (menu_ids: number[]) =>
      apiFetch<{ data: UpesellResponse }>('/ai/upsell', {
        method: 'POST',
        body: { menu_ids },
      }),

    login: (body: { username: string; password: string }) =>
      apiFetch<{ token: string }>('/auth/login', {
        method: 'POST',
        body,
      }),
    getPesanan: () => apiFetch<{ data: Pesanan[] }>('/pesanan'),
    updateStatusPesanan: (id: number, status_pesanan: string) =>
      apiFetch(`/pesanan/${id}/status`, {
        method: 'PATCH',
        body: { status_pesanan },
      }),
    bayarPesanan: (id: number) =>
      apiFetch(`/pesanan/${id}/bayar`, {
        method: 'PATCH',
      }),
    tambahMenu: (body: Omit<Menu, 'id'>) =>
      apiFetch('/menu', {
        method: 'POST',
        body,
      }),
    tambahMeja: (nomor_meja: string) =>
      apiFetch('/meja', {
        method: 'POST',
        body: { nomor_meja },
      }),
    generateDeskripsiAI: (body: {
      nama: string
      kategori: string
      harga: number
    }) =>
      apiFetch<{ data: { deskripsi_menarik: string; tag_rasa: string[] } }>(
        '/ai/deskripsi',
        {
          method: 'POST',
          body,
        }
      ),
  }
}
