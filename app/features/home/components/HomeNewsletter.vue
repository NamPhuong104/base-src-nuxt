<script setup lang="ts">
import { newsletterSchema } from "~/shared/validators/newsletter.schema"

const submitted = ref(false)

const { handleSubmit, errors, defineField, resetForm } = useForm({
  validationSchema: newsletterSchema
})

const [email, emailAttrs] = defineField("email")

const onSubmit = handleSubmit((values) => {
  console.log("newsletter values:", values)
  submitted.value = true
  resetForm()
})
</script>

<template>
  <section class="mt-12 rounded-2xl border p-6">
    <AppSectionTitle title="Demo validate nhẹ" description="Một form cực nhỏ để cho thấy dự án đã có sẵn validate pattern." />

    <form class="flex flex-col gap-3 md:max-w-md" @submit="onSubmit">
      <UiInput v-model="email" v-bind="emailAttrs" type="email" placeholder="Nhập email của bạn" />

      <p v-if="errors.email" class="text-sm text-red-500">
        {{ errors.email }}
      </p>

      <UiButton type="submit" class="w-fit"> Gửi thử </UiButton>

      <p v-if="submitted" class="text-sm text-green-600">Submit thành công. Hiện tại chỉ là mock UI, chưa call API.</p>
    </form>
  </section>
</template>
