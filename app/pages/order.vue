<script setup lang="ts">
import { useRestoService } from '~/services/resto.service'
import type { Menu } from '~/types/resto'

const route = useRoute()
const restoService = useRestoService()

const mejaId = computed(() => Number(route.query.meja_id || 1))
const nomorMeja = computed(() => String(route.query.nomor_meja || mejaId.value))

const menus = ref<Menu[]>([])
const kategoriAktif = ref('Semua')

onMounted(async () => {
  const res = await restoService.getMenu()
  menus.value = res.data || []
})

const daftarKategori = computed(() => {
  const cats = new Set(menus.value.map((m) => m.kategori))
  return ['Semua', ...Array.from(cats)]
})

const menuTersaring = computed(() => {
  if (kategoriAktif.value === 'Semua') return menus.value
  return menus.value.filter((m) => m.kategori === kategoriAktif.value)
})
</script>

<template>
  <div class="min-h-screen bg-slate-50 text-slate-900 pb-16">
    <header class="bg-white border-b border-slate-200 sticky top-0 z-20">
      <div class="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
        <div>
          <h1 class="text-xl font-bold text-blue-600">SmartResto Self-Order</h1>
          <p class="text-xs text-slate-500">Meja {{ nomorMeja }} • Pesan langsung dari meja</p>
        </div>
        <NuxtLink to="/staff" class="text-sm font-medium text-slate-600 hover:text-blue-600">
          Login Staf →
        </NuxtLink>
      </div>
    </header>

    <main class="max-w-6xl mx-auto px-4 py-6 grid grid-cols-1 lg:grid-cols-3 gap-6">
      <div class="lg:col-span-2 space-y-6">
        <SmartAiBox />

        <div class="flex gap-2 overflow-x-auto pb-1">
          <button
            v-for="kat in daftarKategori"
            :key="kat"
            @click="kategoriAktif = kat"
            :class="[
              'px-4 py-1.5 rounded-full text-sm font-medium whitespace-nowrap transition',
              kategoriAktif === kat
                ? 'bg-blue-600 text-white'
                : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-100',
            ]"
          >
            {{ kat }}
          </button>
        </div>

        <div class="grid sm:grid-cols-2 gap-4">
          <MenuCard v-for="item in menuTersaring" :key="item.id" :menu="item" />
        </div>
      </div>

      <CartPanel :meja-id="mejaId" :nomor-meja="nomorMeja" />
    </main>
  </div>
</template>
