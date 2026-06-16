<template>
  <aside class="w-48 min-h-screen bg-portal-sidebar text-white flex flex-col fixed left-0 top-0">
    <div class="bg-portal-accent text-portal-sidebar font-bold text-center py-3 text-sm tracking-widest uppercase">
      Student Portal
    </div>
    <div class="flex flex-col items-center py-6 gap-2 border-b border-white/10">
      <div class="w-14 h-14 rounded-full bg-portal-accent text-portal-sidebar font-bold flex items-center justify-center text-xl">
        {{ student.initials }}
      </div>
      <p class="font-semibold text-sm">{{ student.name }}</p>
      <p class="text-xs text-white/50">Grade {{ student.grade }} – {{ student.section }}</p>
    </div>
    <nav class="flex-1 px-3 py-4 flex flex-col gap-1 text-sm">
      <p class="text-white/40 text-xs uppercase tracking-wider mb-2 px-2">Main Menu</p>
      <NuxtLink to="/dashboard" class="flex items-center gap-2 px-3 py-2 rounded-md transition-colors hover:bg-white/10" active-class="bg-portal-accent text-portal-sidebar font-semibold">
        🏠 Dashboard
      </NuxtLink>
      <NuxtLink to="/schedule" class="flex items-center gap-2 px-3 py-2 rounded-md transition-colors hover:bg-white/10">
        📅 View Schedule
      </NuxtLink>
      <NuxtLink to="/evaluation" class="flex items-center gap-2 px-3 py-2 rounded-md transition-colors hover:bg-white/10">
        ⭐ Teacher Evaluation
      </NuxtLink>
      <NuxtLink to="/profile" class="flex items-center gap-2 px-3 py-2 rounded-md transition-colors hover:bg-white/10">
        👤 View Profile
      </NuxtLink>
    </nav>
    <div class="px-3 py-4 border-t border-white/10 flex flex-col gap-1 text-sm">
      <p class="text-white/40 text-xs uppercase tracking-wider mb-2 px-2">Settings</p>
      <button class="flex items-center gap-2 px-3 py-2 rounded-md hover:bg-white/10 transition-colors w-full text-left">
        🔔 Notifications
      </button>
      <button class="flex items-center gap-2 px-3 py-2 rounded-md hover:bg-white/10 transition-colors w-full text-left">
        🔒 Logout
      </button>
    </div>
  </aside>
</template>

<script setup>
const student = {
  initials: 'JS',
  name: 'Juan Santos',
  grade: '10',
  section: 'Rosal'
}
</script>