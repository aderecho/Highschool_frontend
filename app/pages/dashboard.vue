<template>
  <div class="flex min-h-screen bg-portal-bg">

    <!-- Sidebar -->
    <aside class="w-48 min-h-screen bg-portal-sidebar text-white flex flex-col fixed left-0 top-0">
      <div class="font-bold text-center py-3 text-sm tracking-widest uppercase" style="background-color: #8a1538; color: #FFB81C;">
        Student Portal
      </div>
      <div class="flex flex-col items-center py-6 gap-2 border-b border-white/10">
        <div class="w-14 h-14 rounded-full bg-portal-accent text-portal-sidebar font-bold flex items-center justify-center text-xl">
          JS
        </div>
        <p class="font-semibold text-sm">Juan Santos</p>
        <p class="text-xs text-white/50">Grade 10 – Rosal</p>
      </div>
      <nav class="flex-1 px-3 py-4 flex flex-col gap-1 text-sm">
        <p class="text-white/40 text-xs uppercase tracking-wider mb-2 px-2">Main Menu</p>
        <NuxtLink to="/dashboard" class="flex items-center gap-2 px-3 py-2 rounded-md hover:bg-white/10 transition-colors" active-class="bg-portal-accent text-portal-sidebar font-semibold">
          🏠 Dashboard
        </NuxtLink>
        <NuxtLink to="/schedule" class="flex items-center gap-2 px-3 py-2 rounded-md hover:bg-white/10 transition-colors">
          📅 View Schedule
        </NuxtLink>
        <NuxtLink to="/evaluation" class="flex items-center gap-2 px-3 py-2 rounded-md hover:bg-white/10 transition-colors">
          ⭐ Teacher Evaluation
        </NuxtLink>
        <NuxtLink to="/profile" class="flex items-center gap-2 px-3 py-2 rounded-md hover:bg-white/10 transition-colors">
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

    <!-- Main Content -->
    <div class="ml-48 flex-1 flex gap-4 p-6 items-start">

      <!-- Left Column -->
      <div class="flex-1 flex flex-col gap-5">

        <!-- Header -->
        <div>
          <h1 class="text-2xl font-bold text-portal-text">Dashboard</h1>
          <p class="text-sm text-gray-500">Sunday, June 7, 2026 · School Year 2025–2026</p>
        </div>

        <!-- Stats Cards -->
        <div class="flex gap-4">
          <div class="bg-portal-card text-white rounded-xl p-5 w-48">
            <p class="text-xs text-white/70 mb-1">Enrolled Subjects</p>
            <p class="text-5xl font-bold">8</p>
            <p class="text-xs text-white/60 mt-2">This semester</p>
          </div>
          <div class="bg-white border-2 rounded-xl p-5 w-64" style="border-color: #ffb81c;">
            <p class="text-xs text-gray-500 mb-1">Attendance Rate</p>
            <p class="text-5xl font-bold text-portal-text">96<span class="text-2xl">%</span></p>
            <p class="text-xs text-green-600 mt-2">↑ On track</p>
          </div>
        </div>

        <!-- Today's Class Schedule -->
        <div class="bg-white rounded-xl p-5 shadow-sm">
          <h2 class="text-base font-bold text-portal-text mb-4">Today's Class Schedule</h2>
          <table class="w-full text-sm">
            <thead>
              <tr class="text-left text-xs text-gray-400 uppercase border-b border-gray-100">
                <th class="pb-2 font-medium">Time</th>
                <th class="pb-2 font-medium">Subject</th>
                <th class="pb-2 font-medium">Teacher</th>
                <th class="pb-2 font-medium">Room</th>
                <th class="pb-2 font-medium">Status</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="cls in schedule" :key="cls.subject" class="border-b border-gray-50">
                <td class="py-3">
                  <p class="font-medium text-portal-text">{{ cls.time }}</p>
                  <p class="text-xs text-gray-400">1 hr</p>
                </td>
                <td class="py-3 font-medium text-portal-text">{{ cls.subject }}</td>
                <td class="py-3 text-gray-500">{{ cls.teacher }}</td>
                <td class="py-3 text-gray-500">{{ cls.room }}</td>
                <td class="py-3">
                  <span :class="[
                    'px-2 py-1 rounded text-xs font-medium',
                    cls.status === 'Ongoing' ? 'bg-orange-100 text-orange-600' : 'bg-green-100 text-green-700'
                  ]">{{ cls.status }}</span>
                </td>
              </tr>
            </tbody>
          </table>
          <div class="flex justify-between items-center mt-3">
            <p class="text-xs text-portal-sidebar cursor-pointer hover:underline">View full schedule →</p>
            <p class="text-xs text-gray-400">4 classes · 4 hrs total today</p>
          </div>
        </div>

        <!-- Recent Activity -->
        <div class="bg-white rounded-xl p-5 shadow-sm">
          <h2 class="text-base font-bold text-portal-text mb-4">Recent Activity</h2>
          <table class="w-full text-sm">
            <thead>
              <tr class="text-left text-xs text-gray-400 uppercase border-b border-gray-100">
                <th class="pb-2 font-medium">Action</th>
                <th class="pb-2 font-medium">Subject / Class</th>
                <th class="pb-2 font-medium">Date & Time</th>
                <th class="pb-2 font-medium">Status</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="activity in recentActivity" :key="activity.date" class="border-b border-gray-50">
                <td class="py-3">
                  <div class="flex items-center gap-2">
                    <span :class="[
                      'w-2 h-2 rounded-full flex-shrink-0',
                      activity.status === 'Done' ? 'bg-green-500' : 'bg-yellow-400'
                    ]"></span>
                    {{ activity.action }}
                  </div>
                </td>
                <td class="py-3 text-gray-500">{{ activity.subject }}</td>
                <td class="py-3 text-gray-500">{{ activity.date }}</td>
                <td class="py-3">
                  <span :class="[
                    'text-xs font-medium',
                    activity.status === 'Done' ? 'bg-green-500 text-white px-2 py-1 rounded' : 'text-orange-500'
                  ]">{{ activity.status }}</span>
                </td>
              </tr>
            </tbody>
          </table>
        </div>

      </div>

      <!-- Right Column — Notifications -->
      <div class="w-64 flex-shrink-0 mt-auto" style="margin-top: 228px;">
        <div class="bg-white rounded-xl p-4 shadow-sm">
          <div class="flex justify-between items-center mb-3">
            <h2 class="text-sm font-bold text-portal-text">Notifications</h2>
            <span class="bg-red-500 text-white text-xs px-2 py-0.5 rounded-full">2 new</span>
          </div>
          <div class="flex flex-col gap-3">
            <div v-for="notif in notifications" :key="notif.title" class="flex gap-2 items-start">
              <span :class="[
                'w-2 h-2 rounded-full mt-1 flex-shrink-0',
                notif.isNew ? 'bg-yellow-400' : 'bg-gray-300'
              ]"></span>
              <div>
                <p class="text-xs font-semibold text-portal-text">{{ notif.title }}</p>
                <p class="text-xs text-gray-400">{{ notif.source }}</p>
              </div>
            </div>
          </div>
          <p class="text-xs text-portal-sidebar mt-4 cursor-pointer hover:underline">View all →</p>
        </div>
      </div>

    </div>
  </div>
</template>

<script setup>
definePageMeta({ layout: false })

const schedule = [
  { time: '7:30 – 8:30',   subject: 'Mathematics 10', teacher: 'Mr. Ramos',  room: 'Rm 204', status: 'Ongoing'  },
  { time: '9:00 – 10:00',  subject: 'English 10',     teacher: 'Ms. Garcia', room: 'Rm 101', status: 'Upcoming' },
  { time: '10:30 – 11:30', subject: 'Science 10',     teacher: 'Ms. Lim',    room: 'Rm 302', status: 'Upcoming' },
  { time: '1:00 – 2:00',   subject: 'Filipino 10',    teacher: 'Mr. Cruz',   room: 'Rm 310', status: 'Upcoming' },
]

const recentActivity = [
  { action: 'Grade released',       subject: 'Math 10 · Q2',           date: 'Jun 5, 2026 · 10:42 AM', status: 'Done'    },
  { action: 'Evaluation submitted', subject: 'Mr. Ramos · Math 10',    date: 'Jun 5, 2026 · 9:00 AM',  status: 'Pending' },
  { action: 'Grade released',       subject: 'English 10 · Q2',        date: 'Jun 4, 2026 · 3:30 PM',  status: 'Done'    },
  { action: 'Profile updated',      subject: 'Account · Personal Info', date: 'Jun 3, 2026 · 2:17 PM',  status: 'Done'    },
]

const notifications = [
  { title: 'Midterm Exam Schedule',   source: 'Posted Jun 5 · Math Dept',  isNew: true  },
  { title: 'Class Photo Rescheduled', source: 'Posted Jun 4 · Registrar',  isNew: true  },
  { title: 'No School – Rizal Day',   source: 'Jun 19, 2026',              isNew: false },
]
</script>