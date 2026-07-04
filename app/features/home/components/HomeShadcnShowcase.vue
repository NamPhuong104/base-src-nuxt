<script setup lang="ts">
import { ref } from "vue"
import { toast } from "vue-sonner"

const dialogOpen = ref(false)
const notifyOn = ref(true)
</script>

<template>
  <section class="space-y-8 rounded-xl border p-6">
    <div>
      <h2 class="text-xl font-semibold">Shadcn Showcase</h2>
      <p class="text-sm text-muted-foreground">Demo nhanh các component đã setup sẵn trong base source.</p>
    </div>

    <!-- Dialog / Modal -->
    <div class="flex flex-wrap items-center gap-3">
      <Button @click="dialogOpen = true">Mở Dialog</Button>
      <Dialog v-model:open="dialogOpen">
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Xin chào 👋</DialogTitle>
            <DialogDescription> Đây là demo Dialog / Modal dùng Reka + shadcn-vue. </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button variant="outline" @click="dialogOpen = false">Đóng</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <DropdownMenu>
        <DropdownMenuTrigger as-child>
          <Button variant="outline">Menu</Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent>
          <DropdownMenuItem>Chỉnh sửa</DropdownMenuItem>
          <DropdownMenuItem>Sao chép</DropdownMenuItem>
          <DropdownMenuItem class="text-destructive">Xóa</DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>

      <Badge>New</Badge>
      <Badge variant="secondary">Beta</Badge>
    </div>

    <!-- Accordion -->
    <Accordion type="single" collapsible class="w-full">
      <AccordionItem value="item-1">
        <AccordionTrigger>Đây là gì?</AccordionTrigger>
        <AccordionContent> Base source Nuxt 4 tích hợp sẵn shadcn-vue, Pinia, VeeValidate + Zod. </AccordionContent>
      </AccordionItem>
      <AccordionItem value="item-2">
        <AccordionTrigger>Cách thêm component mới?</AccordionTrigger>
        <AccordionContent> Chạy <code>npm run shadcn:add [tên-component]</code>. </AccordionContent>
      </AccordionItem>
    </Accordion>

    <!-- Tabs -->
    <Tabs default-value="overview" class="w-full">
      <TabsList>
        <TabsTrigger value="overview">Overview</TabsTrigger>
        <TabsTrigger value="settings">Settings</TabsTrigger>
      </TabsList>
      <TabsContent value="overview"> Nội dung tab Overview. </TabsContent>
      <TabsContent value="settings">
        <div class="flex items-center gap-2">
          <Switch v-model:checked="notifyOn" />
          <span class="text-sm">Bật thông báo</span>
        </div>
      </TabsContent>
    </Tabs>

    <!-- Tooltip + Alert -->
    <div class="flex flex-wrap items-center gap-4">
      <TooltipProvider>
        <Tooltip>
          <TooltipTrigger as-child>
            <Button variant="ghost">Hover tôi</Button>
          </TooltipTrigger>
          <TooltipContent>
            <p>Đây là tooltip demo</p>
          </TooltipContent>
        </Tooltip>
      </TooltipProvider>
    </div>

    <Alert>
      <AlertTitle>Lưu ý</AlertTitle>
      <AlertDescription> Đây là component Alert, dùng để hiển thị thông báo trạng thái. </AlertDescription>
    </Alert>

    <Button
      @click="
        () =>
          toast('Event has been created', {
            description: 'Sunday, December 03, 2023 at 9:00 AM',
            action: {
              label: 'Undo',
              onClick: () => console.log('Undo')
            }
          })
      "
    >
      Show Toast
    </Button>
  </section>
</template>
