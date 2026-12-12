export interface Menu {
    id: number
    nama: string
    kategori: string
    harga: number
    deskripsi: string
    tersedia: boolean
}

export interface Meja {
    id: number
    nomor_meja: string
    status: 'kosong' | 'terisi'
}

export interface DetailPesanan {
    id: number
    menu_id: number
    menu?: Menu
    jumlah: number
    harga_satuan: number
    subtotal: number
}

export interface Pesanan {
    id: number
    kode_pesanan: string
    meja_id: number
    meja?: Meja
    nama_pelanggan: string
    total_harga: number
    status_pesanan: 'pending' | 'dimasak' | 'selesai'
    status_bayat: 'belum_bayar' | 'lunas'
    items: DetailPesanan[]
    created_at: string
}


export interface RekomendasiMenu {
    menu_id: number
    nama_menu: string
    harga: number
    alasan_rekomendasi: string
}

export interface ResponAi {
    sapaan_ai: string
    rekomendasi: RekomendasiMenu[]
    total_estimasi: number
}

export interface UpesellResponse {
  pesan_penawaran: string
  menu_tambahan: {
    menu_id: number
    nama_menu: string
    harga: number
    alasan_rekomendasi: string
  } | null
}
