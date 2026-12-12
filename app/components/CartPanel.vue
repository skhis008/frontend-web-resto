<script setup lang="ts">
import { useRestoService } from '~/services/resto.service'

const props = defineProps<{
  mejaId: number
  nomorMeja: string
}>()

const router = useRouter()
const restoService = useRestoService()
const { items, upsell, totalHarga, tambahItem, kurangItem, kosongkanKeranjang } = useCart()

const namaPelanggan = ref('')
const loading = ref(false)
const errorMsg = ref('')

const kirimPesanan = async () => {
  errorMsg.value = ''
  if (!namaPelanggan.value.trim()) {
    errorMsg.value = 'Masukkan nama pemesan terlebih dahulu'
    return
  }
  if (items.value.length === 0) {
    errorMsg.value = 'Keranjang masih kosong'
    return
  }

  loading.value = true
  try {
    const res = await restoService.buatPesanan({
      meja_id: props.mejaId,
      nama_pelanggan: namaPelanggan.value,
      items: items.value.map((i) => ({
        menu_id: i.menu.id,
        jumlah: i.jumlah,
      })),
    })
    const kode = res.data.kode_pesanan
    kosongkanKeranjang()
    router.push(`/track/${kode}`)
  } catch (e: any) {
    errorMsg.value = e?.data?.pesan || 'Gagal mengirim pesanan'
  } finally {
    loading.value = false
  }
}
</script>

<template>
  <aside class="bg-white border border-slate-200 rounded-xl p-5 h-fit sticky top-20 shadow-sm space-y-4">
    <h2 class="font-bold text-lg border-b border-slate-100 pb-3">
      Pesanan Meja {{ nomorMeja }}
    </h2>

    <div>
      <label class="block text-xs font-semibold text-slate-600 mb-1">Nama Pemesan</label>
      <input
        v-model="namaPelanggan"
        type="text"
        placeholder="Contoh: Alif"
        class="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg focus:outline-none focus:border-blue-500"
      />
    </div>

    <div v-if="items.length === 0" class="text-center py-8 text-sm text-slate-400">
      Belum ada menu dipilih
    </div>

    <div v-else class="space-y-3 max-h-64 overflow-y-auto pr-1">
      <div
        v-for="item in items"
        :key="item.menu.id"
        class="flex items-center justify-between text-sm border-b border-slate-100 pb-2"
      >
        <div>
          <p class="font-medium text-slate-800">{{ item.menu.nama }}</p>
          <p class="text-xs text-slate-500">
            Rp{{ (item.menu.harga * item.jumlah).toLocaleString('id-ID') }}
          </p>
        </div>
        <div class="flex items-center gap-2">
          <button
            @click="kurangItem(item.menu.id)"
            class="w-6 h-6 rounded bg-slate-100 hover:bg-slate-200 font-bold"
          >
            -
          </button>
          <span class="w-5 text-center font-semibold">{{ item.jumlah }}</span>
          <button
            @click="tambahItem(item.menu)"
            class="w-6 h-6 rounded bg-blue-100 text-blue-700 hover:bg-blue-200 font-bold"
          >
            +
          </button>
        </div>
      </div>
    </div>

    <!-- Saran Upsell AI -->
    <div
      v-if="upsell?.menu_tambahan && items.length > 0"
      class="p-3 bg-amber-50 border border-amber-200 rounded-lg text-xs space-y-1.5"
    >
      <p class="font-semibold text-amber-800">{{ upsell.pesan_penawaran }}</p>
      <div class="flex items-center justify-between gap-2 pt-1">
        <span class="font-medium text-slate-700">
          {{ upsell.menu_tambahan.nama_menu }} (Rp{{ upsell.menu_tambahan.harga.toLocaleString('id-ID') }})
        </span>
        <button
          @click="
            tambahItem({
              id: upsell.menu_tambahan.menu_id,
              nama: upsell.menu_tambahan.nama_menu,
              harga: upsell.menu_tambahan.harga,
              kategori: 'Pelengkap',
              deskripsi: upsell.menu_tambahan.alasan_rekomendasi,
              tersedia: true,
            })
          "
          class="px-2.5 py-1 bg-amber-600 text-white rounded font-semibold hover:bg-amber-700 shrink-0"
        >
          + Tambah
        </button>
      </div>
    </div>

    <div class="pt-3 border-t border-slate-200 flex justify-between font-bold text-base">
      <span>Total Bayar</span>
      <span class="text-blue-600">Rp{{ totalHarga.toLocaleString('id-ID') }}</span>
    </div>

    <p v-if="errorMsg" class="text-xs text-red-600 font-medium">{{ errorMsg }}</p>

    <button
      @click="kirimPesanan"
      :disabled="loading || items.length === 0"
      class="w-full py-2.5 bg-blue-600 hover:bg-blue-700 disabled:bg-slate-300 text-white font-semibold rounded-lg transition"
    >
      {{ loading ? 'Memproses...' : 'Pesan Sekarang' }}
    </button>
  </aside>
</template>
