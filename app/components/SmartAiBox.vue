<script setup lang="ts">
import { useRestoService } from '~/services/resto.service'
import type { ResponAi } from '~/types/resto'

const restoService = useRestoService()
const { tambahItem } = useCart()

const preferensi = ref('')
const loading = ref(false)
const hasil = ref<ResponAi | null>(null)
const errorMsg = ref('')

const cariRekomendasi = async () => {
  if (preferensi.value.trim().length < 3) return
  loading.value = true
  errorMsg.value = ''
  hasil.value = null

  try {
    const res = await restoService.rekomendasiAI(preferensi.value)
    hasil.value = res.data
  } catch (e: any) {
    errorMsg.value = e?.data?.pesan || 'Asisten AI sedang sibuk, coba sebentar lagi'
  } finally {
    loading.value = false
  }
}
</script>

<template>
  <section class="bg-white border border-blue-200 rounded-xl p-5 shadow-sm">
    <div class="flex items-center gap-2 mb-1.5">
      <span class="px-2.5 py-0.5 text-xs font-semibold bg-blue-100 text-blue-700 rounded-full">
        SmartMenu AI
      </span>
      <h2 class="font-semibold text-slate-800">Bingung mau pesan apa?</h2>
    </div>
    <p class="text-xs text-slate-500 mb-3">
      Tulis selera, mood, atau budget kamu (contoh: <i>"makanan pedas & minum segar di bawah 50 ribu"</i>).
    </p>

    <div class="flex gap-2">
      <input
        v-model="preferensi"
        @keyup.enter="cariRekomendasi"
        type="text"
        placeholder="Ketik keinginanmu..."
        class="flex-1 px-3.5 py-2 text-sm border border-slate-300 rounded-lg focus:outline-none focus:border-blue-500"
      />
      <button
        @click="cariRekomendasi"
        :disabled="loading"
        class="px-4 py-2 bg-blue-600 hover:bg-blue-700 disabled:bg-blue-300 text-white text-sm font-medium rounded-lg transition"
      >
        {{ loading ? 'Mencari...' : 'Tanya AI' }}
      </button>
    </div>

    <p v-if="errorMsg" class="text-xs text-red-600 mt-2">{{ errorMsg }}</p>

    <div v-if="hasil" class="mt-4 p-4 bg-blue-50/70 border border-blue-100 rounded-lg space-y-3">
      <p class="text-sm text-slate-700 font-medium">{{ hasil.sapaan_ai }}</p>
      <div class="grid sm:grid-cols-2 gap-2.5">
        <div
          v-for="rec in hasil.rekomendasi"
          :key="rec.menu_id"
          class="bg-white p-3 rounded-lg border border-blue-100 flex flex-col justify-between"
        >
          <div>
            <div class="flex justify-between font-semibold text-sm gap-2">
              <span>{{ rec.nama_menu }}</span>
              <span class="text-blue-600 shrink-0">Rp{{ rec.harga.toLocaleString('id-ID') }}</span>
            </div>
            <p class="text-xs text-slate-500 mt-1">{{ rec.alasan_rekomendasi }}</p>
          </div>
          <button
            @click="
              tambahItem({
                id: rec.menu_id,
                nama: rec.nama_menu,
                harga: rec.harga,
                kategori: 'Rekomendasi AI',
                deskripsi: rec.alasan_rekomendasi,
                tersedia: true,
              })
            "
            class="mt-2.5 w-full py-1.5 text-xs font-semibold bg-blue-600 text-white rounded hover:bg-blue-700"
          >
            + Tambah ke Keranjang
          </button>
        </div>
      </div>
      <p class="text-xs text-right text-slate-500">
        Estimasi total: <b>Rp{{ hasil.total_estimasi?.toLocaleString('id-ID') }}</b>
      </p>
    </div>
  </section>
</template>
