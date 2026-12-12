<script setup lang="ts">
import { useRestoService } from '~/services/resto.service'
import type { Meja } from '~/types/resto'

const router = useRouter()
const restoService = useRestoService()

const daftarMeja = ref<Meja[]>([])
const kodeTrack = ref('')
const loading = ref(true)

onMounted(async () => {
  try {
    const res = await restoService.getMeja()
    daftarMeja.value = res.data || []
  } catch {
    daftarMeja.value = []
  } finally {
    loading.value = false
  }
})

const pilihMeja = (meja: Meja) => {
  router.push(`/order?meja_id=${meja.id}&nomor_meja=${meja.nomor_meja}`)
}

const lacakPesanan = () => {
  if (!kodeTrack.value.trim()) return
  router.push(`/track/${kodeTrack.value.trim()}`)
}
</script>

<template>
  <div class="min-h-screen bg-slate-50 text-slate-900 flex flex-col justify-between">
    <header class="bg-white border-b border-slate-200">
      <div class="max-w-4xl mx-auto px-4 py-4 flex items-center justify-between">
        <span class="font-extrabold text-xl text-blue-600">SmartResto AI</span>
        <NuxtLink
          to="/staff"
          class="px-3.5 py-1.5 text-xs font-semibold bg-slate-900 text-white rounded-lg hover:bg-slate-800 transition"
        >
          Dashboard Staf →
        </NuxtLink>
      </div>
    </header>

    <main class="max-w-4xl mx-auto px-4 py-10 w-full space-y-8">
      <div class="text-center space-y-2">
        <span class="px-3 py-1 text-xs font-semibold bg-blue-100 text-blue-700 rounded-full">
          Self-Order & SmartMenu AI
        </span>
        <h1 class="text-3xl font-extrabold text-slate-900">
          Selamat Datang di SmartResto
        </h1>
        <p class="text-sm text-slate-500 max-w-md mx-auto">
          Pilih nomor meja tempat kamu duduk untuk mulai memesan makanan dengan bantuan rekomendasi AI.
        </p>
      </div>

      <!-- Grid Pilih Meja -->
      <section class="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm space-y-4">
        <div class="flex items-center justify-between">
          <h2 class="font-bold text-base">Pilih Nomor Meja</h2>
          <span class="text-xs text-slate-400">Simulasi Scan QR Meja</span>
        </div>

        <div v-if="loading" class="text-sm text-slate-400 py-6 text-center">
          Memuat daftar meja...
        </div>

        <div v-else-if="daftarMeja.length === 0" class="text-center py-6 space-y-3">
          <p class="text-sm text-slate-500">
            Belum ada meja terdaftar di database. Buat meja dulu di Dashboard Staf atau lanjut dengan Meja 1.
          </p>
          <NuxtLink
            to="/order?meja_id=1&nomor_meja=1"
            class="inline-block px-4 py-2 bg-blue-600 text-white text-sm font-semibold rounded-lg"
          >
            Masuk sebagai Meja 1 →
          </NuxtLink>
        </div>

        <div v-else class="grid grid-cols-2 sm:grid-cols-4 gap-3">
          <button
            v-for="m in daftarMeja"
            :key="m.id"
            @click="pilihMeja(m)"
            class="p-4 border border-slate-200 rounded-xl hover:border-blue-500 hover:bg-blue-50/50 transition text-center space-y-1"
          >
            <p class="font-bold text-lg text-slate-800">Meja {{ m.nomor_meja }}</p>
            <span
              :class="[
                'inline-block text-[11px] px-2 py-0.5 rounded-full font-semibold',
                m.status === 'kosong'
                  ? 'bg-emerald-100 text-emerald-700'
                  : 'bg-amber-100 text-amber-700',
              ]"
            >
              {{ m.status }}
            </span>
          </button>
        </div>
      </section>

      <!-- Lacak Kode Pesanan -->
      <section class="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm space-y-3">
        <h2 class="font-bold text-base">Sudah Memesan? Lacak Status Pesanan</h2>
        <div class="flex gap-2">
          <input
            v-model="kodeTrack"
            @keyup.enter="lacakPesanan"
            type="text"
            placeholder="Masukkan kode pesanan (contoh: ORD-20261212-XXXX)"
            class="flex-1 px-3.5 py-2 text-sm border border-slate-300 rounded-lg focus:outline-none focus:border-blue-500"
          />
          <button
            @click="lacakPesanan"
            class="px-5 py-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold rounded-lg transition"
          >
            Lacak
          </button>
        </div>
      </section>
    </main>

    <footer class="text-center text-xs text-slate-400 py-6">
      SmartResto Fullstack • Go Gin + Nuxt 4 + Gemini AI
    </footer>
  </div>
</template>
