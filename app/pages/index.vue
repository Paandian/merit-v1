<script setup>
const { absolute } = useSiteMeta()

useSeoMeta({
  title: 'Merit Skills Academy | F&B and Computer Systems Training, Skudai',
  description:
    'JPK-accredited training centre L02145 in Skudai, Johor. F&B service, supervision, computer systems and PPA-PPT assessment.',
  ogTitle: 'Merit Skills Academy | Real skills. National recognition.',
  ogDescription:
    'F&B service, supervision and computer systems training in Skudai, Johor. JPK Centre L02145. PPA-PPT assessment for experienced workers.',
  ogImage: absolute('images/site/hero-student.jpg'),
})
</script>

<template>
  <div>
    <AppHero />
    <AppPathways />
    <AppProgrammes />
    <AppRpel />
    <AppCampus />
    <AppPartners />
    <AppAbout />
    <AppConsultation />
  </div>
</template>
