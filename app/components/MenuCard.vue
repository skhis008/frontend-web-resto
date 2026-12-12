<script setup lang="ts">
import { useCart } from '~/composables/useCart';
import type { Menu } from '~/types/resto';

defineProps<{
    menu: Menu
}>()

const { tambahItem } = useCart()
</script>

<template>
    <div class="bg-white border border-slate-200 rounded-xl p-4 flex flex-col justify-between shadow-sm hover:border-blue-300 transition">
        <div>
            <div class="flex items-start justify-between gap-2">
                <h3 class="font-semibold text-slate-800">{{ menu.nama }}</h3>
                <span class="text-xs px-2 py-0.5 rounded bg-slate-100 text-slate-600 shrink-0">{{ menu.kategori }}</span>
            </div>
            <p class="text-xs text-slate-500 mt-1.5 line-clamp-2">{{ menu.deskripsi || 'Hidangan spesial racikan dapur kami' }}</p>
        </div>

        <div class="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between ">
            <span class="font-bold text-blue-600">Rp{{ menu.harga.toLocaleString('id-ID') }}</span>
            <button
                @click="tambahItem(menu)"
                :disabled="!menu.tersedia"
                class="px-3.5 py-1.5 text-xs font-semibold rounded-lg transition bg-blue-600 text-white hover:bg-blue-700 disabled:bg-slate-200 disabled:text-slate-400">
                {{ menu.tersedia ? '+ Tambah' : 'Habis' }}
            </button>
        </div>
    </div>
</template>
